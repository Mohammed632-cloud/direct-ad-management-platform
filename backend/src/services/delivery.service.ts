/**
 * Delivery Engine Service
 * Feature: direct-ad-management
 * Handles ad selection, serving, and tracking
 */

import { PrismaClient, DirectCampaignStatus, CreativeStatus, CapType } from '@prisma/client';
import { TargetingService, DeviceInfo, GeoInfo, CampaignTargeting } from './targeting.service';

export interface AdRequestContext {
  zoneId: string;
  timestamp: Date;
  userAgent?: string;
  ipAddress?: string;
  pageUrl?: string;
  pageKeywords?: string[];
}

export interface AdResponse {
  campaignId: string;
  creative: {
    id: string;
    type: string;
    dimensions: string;
    clickUrl: string | null;
    assetUrl: string | null;
    htmlBlob: string | null;
    scriptContent: string | null;
    videoUrl: string | null;
    posterUrl: string | null;
    duration: number | null;
    autoplay: boolean | null;
    muted: boolean | null;
    controls: boolean | null;
  };
  trackingPixel: string;
  clickTrackingUrl: string;
}

export class DeliveryEngine {
  private targetingService: TargetingService;

  constructor(private prisma: PrismaClient) {
    this.targetingService = new TargetingService();
  }

  /**
   * Select an ad for a given zone
   * Requirements: 6.1, 6.2, 6.3, 6.4, 6.5
   * 
   * Ad Selection Algorithm:
   * 1. Filter campaigns by zone assignment
   * 2. Filter by date range (startDate <= now <= endDate)
   * 3. Filter by status (ACTIVE only)
   * 4. Filter by targeting (geo, device, schedule, keywords)
   * 5. Filter by cap (exclude campaigns at 100% of cap)
   * 6. Sort by weight (descending)
   * 7. Apply allocation percentages
   * 8. Select creative (rotate if multiple)
   * 9. Return ad response with tracking URLs
   */
  async selectAd(context: AdRequestContext): Promise<AdResponse | null> {
    const { zoneId, timestamp } = context;

    // Parse device info from User-Agent
    const deviceInfo: DeviceInfo = context.userAgent
      ? this.targetingService.parseDevice(context.userAgent)
      : { type: 'desktop' };

    // Get geo info from IP
    const geoInfo: GeoInfo | null = context.ipAddress
      ? this.targetingService.getGeoFromIP(context.ipAddress)
      : null;

    // Normalize page keywords
    const pageKeywords = (context.pageKeywords || []).map((k) => k.toLowerCase());

    // Verify zone exists
    const zone = await this.prisma.zone.findUnique({
      where: { id: zoneId },
    });

    if (!zone) {
      return null;
    }

    // Get eligible campaigns (with targeting filters)
    const eligibleCampaigns = await this.getEligibleCampaigns(
      zoneId,
      timestamp,
      deviceInfo,
      geoInfo,
      pageKeywords
    );

    if (eligibleCampaigns.length === 0) {
      return null;
    }

    // Select campaign based on weight and allocation
    const selectedCampaign = await this.selectCampaignByWeight(eligibleCampaigns, zoneId);

    if (!selectedCampaign) {
      return null;
    }

    // Select creative (rotate if multiple)
    const creative = await this.selectCreative(selectedCampaign.id);

    if (!creative) {
      return null;
    }

    // Generate tracking URLs
    const trackingPixel = this.generateTrackingPixel(selectedCampaign.id, zoneId);
    const clickTrackingUrl = this.generateClickTrackingUrl(selectedCampaign.id, zoneId, creative.clickUrl);

    return {
      campaignId: selectedCampaign.id,
      creative: {
        id: creative.id,
        type: creative.type,
        dimensions: creative.dimensions,
        clickUrl: creative.clickUrl,
        assetUrl: creative.assetUrl,
        htmlBlob: creative.htmlBlob,
        scriptContent: creative.scriptContent,
        videoUrl: creative.videoUrl,
        posterUrl: creative.posterUrl,
        duration: creative.duration,
        autoplay: creative.autoplay,
        muted: creative.muted,
        controls: creative.controls,
      },
      trackingPixel,
      clickTrackingUrl,
    };
  }

  /**
   * Get eligible campaigns for a zone
   * Requirements: 6.1
   * 
   * Filters:
   * - Assigned to zone
   * - Within date range
   * - Status is ACTIVE
   * - Targeting criteria (geo, device, schedule, keywords)
   * - Below cap (not at 100%)
   */
  async getEligibleCampaigns(
    zoneId: string,
    timestamp: Date,
    deviceInfo: DeviceInfo,
    geoInfo: GeoInfo | null,
    pageKeywords: string[]
  ) {
    // Get campaigns assigned to this zone
    const zoneBookings = await this.prisma.zoneBooking.findMany({
      where: {
        zoneId,
      },
      include: {
        campaign: {
          include: {
            creatives: true,
            metrics: true,
          },
        },
      },
    });

    const eligibleCampaigns = [];

    for (const booking of zoneBookings) {
      const campaign = booking.campaign;

      // Filter by date range
      if (timestamp < campaign.startDate || timestamp > campaign.endDate) {
        continue;
      }

      // Filter by status (ACTIVE only)
      if (campaign.status !== 'ACTIVE') {
        continue;
      }

      // Filter by cap (exclude campaigns at 100%)
      if (await this.isAtCap(campaign.id, campaign.capType, campaign.capValue)) {
        continue;
      }

      // Filter by creative availability
      const hasActiveCreatives = campaign.creatives.some(
        (c) => c.status === CreativeStatus.ACTIVE
      );

      if (!hasActiveCreatives) {
        continue;
      }

      // NEW: Apply targeting filters
      // Parse targeting from JSON if it's a string
      let targeting: CampaignTargeting | null = null;
      if (campaign.targeting) {
        if (typeof campaign.targeting === 'string') {
          try {
            targeting = JSON.parse(campaign.targeting);
          } catch (e) {
            console.error('Error parsing targeting JSON:', e);
            targeting = null;
          }
        } else {
          targeting = campaign.targeting as CampaignTargeting;
        }
      }

      const matchesTargeting = this.targetingService.matchesTargeting(targeting, {
        deviceInfo,
        geoInfo,
        timestamp,
        startTime: campaign.startTime || undefined,
        endTime: campaign.endTime || undefined,
        pageKeywords,
      });

      if (!matchesTargeting) {
        continue;
      }

      eligibleCampaigns.push({
        ...campaign,
        allocationPercentage: booking.allocationPercentage,
      });
    }

    // Sort by weight (descending)
    eligibleCampaigns.sort((a, b) => b.weight - a.weight);

    return eligibleCampaigns;
  }

  /**
   * Check if campaign is at cap
   * Requirements: 6.3
   */
  private async isAtCap(
    campaignId: string,
    capType: CapType,
    capValue: number | null
  ): Promise<boolean> {
    // UNLIMITED campaigns never reach cap
    if (capType === CapType.UNLIMITED) {
      return false;
    }

    // Get campaign metrics
    const metrics = await this.prisma.directMetric.aggregate({
      where: { campaignId },
      _sum: {
        impressions: true,
        clicks: true,
      },
    });

    const totalImpressions = metrics._sum.impressions || 0;
    const totalClicks = metrics._sum.clicks || 0;

    // Check cap based on type
    if (capType === CapType.IMPRESSIONS && capValue) {
      return totalImpressions >= capValue;
    }

    if (capType === CapType.CLICKS && capValue) {
      return totalClicks >= capValue;
    }

    return false;
  }

  /**
   * Select campaign based on weight and allocation percentage
   * Requirements: 6.2, 6.4
   * 
   * Uses weighted random selection respecting allocation percentages
   */
  private async selectCampaignByWeight(
    eligibleCampaigns: any[],
    zoneId: string
  ): Promise<any | null> {
    if (eligibleCampaigns.length === 0) {
      return null;
    }

    // Calculate total weight considering allocation percentages
    const totalWeight = eligibleCampaigns.reduce((sum, campaign) => {
      // Weight is multiplied by allocation percentage (0-100)
      return sum + campaign.weight * (campaign.allocationPercentage / 100);
    }, 0);

    if (totalWeight === 0) {
      return null;
    }

    // Generate random number between 0 and totalWeight
    const random = Math.random() * totalWeight;

    // Select campaign based on weighted random
    let cumulativeWeight = 0;
    for (const campaign of eligibleCampaigns) {
      cumulativeWeight += campaign.weight * (campaign.allocationPercentage / 100);
      if (random <= cumulativeWeight) {
        return campaign;
      }
    }

    // Fallback to first campaign (should not reach here)
    return eligibleCampaigns[0];
  }

  /**
   * Select creative for campaign (rotate if multiple)
   * Requirements: 5.5
   */
  private async selectCreative(campaignId: string) {
    // Get active creatives for campaign
    const creatives = await this.prisma.adCreative.findMany({
      where: {
        campaignId,
        status: CreativeStatus.ACTIVE,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    if (creatives.length === 0) {
      return null;
    }

    // Simple rotation: select random creative
    // In production, this could be more sophisticated (round-robin, weighted, etc.)
    const randomIndex = Math.floor(Math.random() * creatives.length);
    return creatives[randomIndex];
  }

  /**
   * Generate tracking pixel URL
   * Requirements: 6.5, 7.1
   */
  private generateTrackingPixel(campaignId: string, zoneId: string): string {
    // In production, this would be a full URL to the tracking endpoint
    return `/api/track/impression?campaignId=${campaignId}&zoneId=${zoneId}`;
  }

  /**
   * Generate click tracking URL
   * Requirements: 6.5, 7.2
   */
  private generateClickTrackingUrl(
    campaignId: string,
    zoneId: string,
    destinationUrl: string | null
  ): string {
    // In production, this would be a full URL to the click tracking endpoint
    const encodedDestination = encodeURIComponent(destinationUrl || '');
    return `/api/track/click?campaignId=${campaignId}&zoneId=${zoneId}&destination=${encodedDestination}`;
  }

  /**
   * Record impression
   * Requirements: 7.1
   */
  async recordImpression(campaignId: string, zoneId: string, timestamp: Date): Promise<void> {
    // Verify campaign and zone exist
    const campaign = await this.prisma.directCampaign.findUnique({
      where: { id: campaignId },
    });

    const zone = await this.prisma.zone.findUnique({
      where: { id: zoneId },
    });

    if (!campaign || !zone) {
      throw new Error('Campaign or zone not found');
    }

    // Create or update metric record
    const existingMetric = await this.prisma.directMetric.findFirst({
      where: {
        campaignId,
        zoneId,
        date: {
          gte: new Date(timestamp.getFullYear(), timestamp.getMonth(), timestamp.getDate()),
          lt: new Date(timestamp.getFullYear(), timestamp.getMonth(), timestamp.getDate() + 1),
        },
      },
    });

    if (existingMetric) {
      await this.prisma.directMetric.update({
        where: { id: existingMetric.id },
        data: {
          impressions: existingMetric.impressions + 1,
        },
      });
    } else {
      await this.prisma.directMetric.create({
        data: {
          campaignId,
          zoneId,
          date: new Date(timestamp.getFullYear(), timestamp.getMonth(), timestamp.getDate()),
          impressions: 1,
          clicks: 0,
        },
      });
    }
  }

  /**
   * Record click
   * Requirements: 7.2
   */
  async recordClick(campaignId: string, zoneId: string, timestamp: Date): Promise<void> {
    // Verify campaign and zone exist
    const campaign = await this.prisma.directCampaign.findUnique({
      where: { id: campaignId },
    });

    const zone = await this.prisma.zone.findUnique({
      where: { id: zoneId },
    });

    if (!campaign || !zone) {
      throw new Error('Campaign or zone not found');
    }

    // Create or update metric record
    const existingMetric = await this.prisma.directMetric.findFirst({
      where: {
        campaignId,
        zoneId,
        date: {
          gte: new Date(timestamp.getFullYear(), timestamp.getMonth(), timestamp.getDate()),
          lt: new Date(timestamp.getFullYear(), timestamp.getMonth(), timestamp.getDate() + 1),
        },
      },
    });

    if (existingMetric) {
      await this.prisma.directMetric.update({
        where: { id: existingMetric.id },
        data: {
          clicks: existingMetric.clicks + 1,
        },
      });
    } else {
      await this.prisma.directMetric.create({
        data: {
          campaignId,
          zoneId,
          date: new Date(timestamp.getFullYear(), timestamp.getMonth(), timestamp.getDate()),
          impressions: 0,
          clicks: 1,
        },
      });
    }
  }
}
