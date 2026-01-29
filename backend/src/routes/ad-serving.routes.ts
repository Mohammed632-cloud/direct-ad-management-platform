/**
 * Ad Serving Routes
 * Feature: direct-ad-management
 * HTTP endpoints for ad serving and tracking
 */

import { Router, Request, Response } from 'express';
import prisma from '../config/prisma';
import { DeliveryEngine } from '../services/delivery.service';

const router = Router();
const deliveryEngine = new DeliveryEngine(prisma);

/**
 * Ad serving endpoint
 * GET /api/ads/serve?zoneId=<zoneId>
 * Requirements: 6.1, 6.5
 */
router.get('/serve', async (req: Request, res: Response) => {
  try {
    const { zoneId, pageUrl, keywords } = req.query;

    if (!zoneId || typeof zoneId !== 'string') {
      console.error('Ad serve error: Ad unit ID is required');
      return res.status(400).json({ error: 'Ad unit ID is required' });
    }

    console.log(`[Ad Serve] Request for zoneId: ${zoneId}`);

    // Extract IP address (handles proxy headers)
    const ipAddress = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() 
      || req.headers['x-real-ip'] as string
      || req.ip
      || req.socket.remoteAddress
      || '';

    const context = {
      zoneId,
      timestamp: new Date(),
      userAgent: req.headers['user-agent'],
      ipAddress,
      pageUrl: pageUrl as string | undefined,
      pageKeywords: keywords ? (keywords as string).split(',').map((k) => k.trim()) : [],
    };

    const adResponse = await deliveryEngine.selectAd(context);

    if (!adResponse) {
      console.log(`[Ad Serve] No eligible ads found for zoneId: ${zoneId}`);
      // No eligible ads found
      return res.status(204).send();
    }

    console.log(`[Ad Serve] Serving ad for campaignId: ${adResponse.campaignId}, zoneId: ${zoneId}`);
    return res.json(adResponse);
  } catch (error) {
    console.error('[Ad Serve] Error serving ad:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

/**
 * Impression tracking endpoint
 * GET /api/track/impression?campaignId=<campaignId>&zoneId=<zoneId>
 * Requirements: 7.1
 */
router.get('/track/impression', async (req: Request, res: Response) => {
  try {
    const { campaignId, zoneId } = req.query;

    if (!campaignId || typeof campaignId !== 'string') {
      return res.status(400).json({ error: 'Campaign ID is required' });
    }

    if (!zoneId || typeof zoneId !== 'string') {
      return res.status(400).json({ error: 'Ad unit ID is required' });
    }

    await deliveryEngine.recordImpression(campaignId, zoneId, new Date());

    // Return 1x1 transparent pixel
    const pixel = Buffer.from(
      'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      'base64'
    );

    res.writeHead(200, {
      'Content-Type': 'image/gif',
      'Content-Length': pixel.length,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    });

    return res.end(pixel);
  } catch (error) {
    console.error('Error tracking impression:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Click tracking endpoint
 * GET /api/track/click?campaignId=<campaignId>&zoneId=<zoneId>&destination=<url>
 * Requirements: 7.2
 */
router.get('/track/click', async (req: Request, res: Response) => {
  try {
    const { campaignId, zoneId, destination } = req.query;

    if (!campaignId || typeof campaignId !== 'string') {
      return res.status(400).json({ error: 'Campaign ID is required' });
    }

    if (!zoneId || typeof zoneId !== 'string') {
      return res.status(400).json({ error: 'Ad unit ID is required' });
    }

    // Record click asynchronously (don't wait)
    deliveryEngine.recordClick(campaignId, zoneId, new Date()).catch((error) => {
      console.error('Error recording click:', error);
    });

    // Redirect to destination URL
    if (destination && typeof destination === 'string') {
      return res.redirect(decodeURIComponent(destination));
    }

    return res.status(400).json({ error: 'Destination URL is required' });
  } catch (error) {
    console.error('Error tracking click:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Video start tracking endpoint
 * GET /api/ads/track/video-start?campaignId=<campaignId>&zoneId=<zoneId>
 */
router.get('/track/video-start', async (req: Request, res: Response) => {
  try {
    const { campaignId, zoneId } = req.query;

    if (!campaignId || typeof campaignId !== 'string' || !zoneId || typeof zoneId !== 'string') {
      return res.status(400).json({ error: 'Campaign ID and Zone ID are required' });
    }

    // Record as impression (video start counts as impression)
    deliveryEngine.recordImpression(campaignId, zoneId, new Date()).catch((error) => {
      console.error('Error recording video start impression:', error);
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error tracking video start:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Video quartile tracking endpoint
 * GET /api/ads/track/video-quartile?campaignId=<campaignId>&zoneId=<zoneId>&quartile=<25|50|75>
 */
router.get('/track/video-quartile', async (req: Request, res: Response) => {
  try {
    const { campaignId, zoneId, quartile } = req.query;

    if (!campaignId || typeof campaignId !== 'string' || !zoneId || typeof zoneId !== 'string') {
      return res.status(400).json({ error: 'Campaign ID and Zone ID are required' });
    }

    // Log quartile for future analytics (currently just acknowledge)
    // In production, you might want to store quartile data separately
    console.log(`Video quartile ${quartile} reached for campaign ${campaignId} in zone ${zoneId}`);

    return res.status(200).json({ success: true, quartile });
  } catch (error) {
    console.error('Error tracking video quartile:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Video complete tracking endpoint
 * GET /api/ads/track/video-complete?campaignId=<campaignId>&zoneId=<zoneId>
 */
router.get('/track/video-complete', async (req: Request, res: Response) => {
  try {
    const { campaignId, zoneId } = req.query;

    if (!campaignId || typeof campaignId !== 'string' || !zoneId || typeof zoneId !== 'string') {
      return res.status(400).json({ error: 'Campaign ID and Zone ID are required' });
    }

    // Log video completion for analytics
    console.log(`Video completed for campaign ${campaignId} in zone ${zoneId}`);

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error tracking video complete:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Diagnostic endpoint to check zone setup
 * GET /api/ads/diagnose?zoneId=<zoneId>
 */
router.get('/diagnose', async (req: Request, res: Response) => {
  try {
    const { zoneId } = req.query;

    if (!zoneId || typeof zoneId !== 'string') {
      return res.status(400).json({ error: 'Ad unit ID is required' });
    }

    const zone = await prisma.zone.findUnique({
      where: { id: zoneId },
      include: {
        zoneBookings: {
          include: {
            campaign: {
              include: {
                creatives: true,
              },
            },
          },
        },
      },
    });

    if (!zone) {
      return res.status(404).json({ error: 'Zone not found', zoneId });
    }

    const now = new Date();
    const diagnostics = {
      zone: {
        id: zone.id,
        name: zone.name,
        exists: true,
      },
      campaigns: zone.zoneBookings.map((booking) => {
        const campaign = booking.campaign;
        const isInDateRange = new Date(campaign.startDate) <= now && now <= new Date(campaign.endDate);
        const isActive = campaign.status === 'ACTIVE';
        const hasCreatives = campaign.creatives.length > 0;
        const hasActiveCreatives = campaign.creatives.some((c: any) => c.status === 'ACTIVE');

        return {
          id: campaign.id,
          name: campaign.name,
          status: campaign.status,
          startDate: campaign.startDate,
          endDate: campaign.endDate,
          isInDateRange,
          isActive,
          hasCreatives,
          hasActiveCreatives,
          creativesCount: campaign.creatives.length,
          activeCreativesCount: campaign.creatives.filter((c: any) => c.status === 'ACTIVE').length,
          allocationPercentage: booking.allocationPercentage,
          eligible: isActive && isInDateRange && hasActiveCreatives,
        };
      }),
      summary: {
        totalCampaigns: zone.zoneBookings.length,
        activeCampaigns: zone.zoneBookings.filter((b) => b.campaign.status === 'ACTIVE').length,
        eligibleCampaigns: zone.zoneBookings.filter((b) => {
          const c = b.campaign;
          const isInDateRange = new Date(c.startDate) <= now && now <= new Date(c.endDate);
          const isActive = c.status === 'ACTIVE';
          const hasActiveCreatives = c.creatives.some((cr: any) => cr.status === 'ACTIVE');
          return isActive && isInDateRange && hasActiveCreatives;
        }).length,
      },
    };

    return res.json(diagnostics);
  } catch (error) {
    console.error('Error diagnosing zone:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
