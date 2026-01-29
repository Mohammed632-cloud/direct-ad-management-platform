/**
 * Zone Service
 * Feature: direct-ad-management
 * Handles all business logic for zone (inventory) management
 */

import { PrismaClient, ZoneStyle } from '@prisma/client';

export interface CreateZoneInput {
  networkId: string;
  name: string;
  dimensions: string;
  width?: number;
  height?: number;
  placementMetadata?: any;
  style: ZoneStyle;
  advertisementCount?: number;
  allowDuplicateAds?: boolean;
  concurrentCampaigns?: number | null;
  advertisementLabel?: string;
  archived?: boolean;
  rssShuffleEnabled?: boolean;
  customCss?: string;
  alias?: string;
}

export interface UpdateZoneInput {
  name?: string;
  dimensions?: string;
  width?: number;
  height?: number;
  placementMetadata?: any;
  style?: ZoneStyle;
  advertisementCount?: number;
  allowDuplicateAds?: boolean;
  concurrentCampaigns?: number | null;
  advertisementLabel?: string;
  archived?: boolean;
  rssShuffleEnabled?: boolean;
  customCss?: string;
  alias?: string;
}

export interface AvailabilityResult {
  zoneId: string;
  zoneName: string;
  totalCapacity: number;
  bookedPercentage: number;
  availablePercentage: number;
  overlappingCampaigns: Array<{
    campaignId: string;
    campaignName: string;
    allocationPercentage: number;
    startDate: Date;
    endDate: Date;
  }>;
  isOverbooked: boolean;
}

export class ZoneService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Create a new zone with validation
   * Requirements: 3.2
   */
  async createZone(input: CreateZoneInput) {
    // Validate required fields
    if (!input.name || input.name.trim().length === 0) {
      throw new Error('Zone name is required');
    }

    if (!input.dimensions || input.dimensions.trim().length === 0) {
      throw new Error('Zone dimensions are required');
    }

    if (!input.networkId) {
      throw new Error('Network ID is required');
    }

    // Verify network exists
    const network = await this.prisma.network.findUnique({
      where: { id: input.networkId },
    });

    if (!network) {
      throw new Error('Network not found');
    }

    // Create zone with all fields
    return this.prisma.zone.create({
      data: {
        networkId: input.networkId,
        name: input.name.trim(),
        dimensions: input.dimensions.trim(),
        width: input.width,
        height: input.height,
        placementMetadata: input.placementMetadata || null,
        style: input.style,
        advertisementCount: input.advertisementCount || 1,
        allowDuplicateAds: input.allowDuplicateAds || false,
        concurrentCampaigns: input.concurrentCampaigns,
        advertisementLabel: input.advertisementLabel,
        archived: input.archived || false,
        rssShuffleEnabled: input.rssShuffleEnabled || false,
        customCss: input.customCss,
        alias: input.alias,
      },
    });
  }

  /**
   * Update an existing zone
   * Requirements: 3.3
   */
  async updateZone(id: string, input: UpdateZoneInput) {
    // Verify zone exists
    const zone = await this.prisma.zone.findUnique({
      where: { id },
    });

    if (!zone) {
      throw new Error('Zone not found');
    }

    // Validate fields if provided
    if (input.name !== undefined && input.name.trim().length === 0) {
      throw new Error('Zone name cannot be empty');
    }

    if (input.dimensions !== undefined && input.dimensions.trim().length === 0) {
      throw new Error('Zone dimensions cannot be empty');
    }

    // Update zone
    return this.prisma.zone.update({
      where: { id },
      data: {
        ...(input.name !== undefined && { name: input.name.trim() }),
        ...(input.dimensions !== undefined && { dimensions: input.dimensions.trim() }),
        ...(input.placementMetadata !== undefined && { placementMetadata: input.placementMetadata }),
        ...(input.style !== undefined && { style: input.style }),
      },
    });
  }

  /**
   * Get zones with optional filtering
   * Requirements: 3.1
   */
  async getZones(filters?: {
    networkId?: string;
    style?: ZoneStyle;
    search?: string;
  }) {
    return this.prisma.zone.findMany({
      where: {
        ...(filters?.networkId && { networkId: filters.networkId }),
        ...(filters?.style && { style: filters.style }),
        ...(filters?.search && {
          OR: [
            {
              name: {
                contains: filters.search,
                mode: 'insensitive',
              },
            },
            {
              dimensions: {
                contains: filters.search,
                mode: 'insensitive',
              },
            },
          ],
        }),
      },
      include: {
        _count: {
          select: {
            zoneBookings: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Calculate zone availability for a date range
   * Requirements: 3.3, 3.4, 13.1
   */
  async calculateAvailability(
    zoneId: string,
    startDate: Date,
    endDate: Date
  ): Promise<AvailabilityResult> {
    // Verify zone exists
    const zone = await this.prisma.zone.findUnique({
      where: { id: zoneId },
      include: {
        zoneBookings: {
          include: {
            campaign: true,
          },
        },
      },
    });

    if (!zone) {
      throw new Error('Zone not found');
    }

    // Find overlapping campaigns
    const overlappingCampaigns = zone.zoneBookings
      .filter((booking) => {
        const campaignStart = booking.campaign.startDate;
        const campaignEnd = booking.campaign.endDate;

        // Check if date ranges overlap
        return campaignStart <= endDate && campaignEnd >= startDate;
      })
      .map((booking) => ({
        campaignId: booking.campaign.id,
        campaignName: booking.campaign.name,
        allocationPercentage: booking.allocationPercentage,
        startDate: booking.campaign.startDate,
        endDate: booking.campaign.endDate,
      }));

    // Calculate total booked percentage
    const bookedPercentage = overlappingCampaigns.reduce(
      (sum, campaign) => sum + campaign.allocationPercentage,
      0
    );

    const availablePercentage = Math.max(0, 100 - bookedPercentage);
    const isOverbooked = bookedPercentage > 100;

    return {
      zoneId: zone.id,
      zoneName: zone.name,
      totalCapacity: 100,
      bookedPercentage,
      availablePercentage,
      overlappingCampaigns,
      isOverbooked,
    };
  }

  /**
   * Check if adding a booking would cause overbooking
   * Requirements: 3.5, 13.2, 13.3, 13.4
   */
  async checkOverbooking(
    zoneId: string,
    campaignId: string,
    allocationPercentage: number,
    startDate: Date,
    endDate: Date
  ): Promise<{ isValid: boolean; message?: string; currentBooking?: number }> {
    // Validate allocation percentage
    if (allocationPercentage < 0 || allocationPercentage > 100) {
      return {
        isValid: false,
        message: 'Allocation percentage must be between 0 and 100',
      };
    }

    // Get current availability
    const availability = await this.calculateAvailability(zoneId, startDate, endDate);

    // Check if this would cause overbooking
    const newTotalBooking = availability.bookedPercentage + allocationPercentage;

    if (newTotalBooking > 100) {
      return {
        isValid: false,
        message: `Adding ${allocationPercentage}% would exceed capacity. Currently booked: ${availability.bookedPercentage}%, Available: ${availability.availablePercentage}%`,
        currentBooking: availability.bookedPercentage,
      };
    }

    return {
      isValid: true,
      currentBooking: availability.bookedPercentage,
    };
  }

  /**
   * Get zone detail with bookings and performance
   * Requirements: 3.4
   */
  async getZoneDetail(id: string) {
    const zone = await this.prisma.zone.findUnique({
      where: { id },
      include: {
        network: true,
        zoneBookings: {
          include: {
            campaign: {
              include: {
                advertiser: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
        metrics: {
          orderBy: {
            date: 'desc',
          },
          take: 30, // Last 30 days
        },
      },
    });

    if (!zone) {
      throw new Error('Zone not found');
    }

    // Calculate performance summary
    const totalImpressions = zone.metrics.reduce((sum, metric) => sum + metric.impressions, 0);
    const totalClicks = zone.metrics.reduce((sum, metric) => sum + metric.clicks, 0);
    const ctr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;

    return {
      ...zone,
      performanceSummary: {
        totalImpressions,
        totalClicks,
        ctr,
        activeCampaigns: zone.zoneBookings.filter(
          (booking) => booking.campaign.status === 'ACTIVE'
        ).length,
      },
    };
  }
}
