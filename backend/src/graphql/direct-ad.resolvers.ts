/**
 * GraphQL Resolvers for Direct Ad Management
 * Feature: direct-ad-management
 */

import { GraphQLJSON } from 'graphql-scalars';
import { Context } from './context';
import { AdvertiserService } from '../services/advertiser.service';
import { ZoneService } from '../services/zone.service';
import { CampaignService } from '../services/campaign.service';
import { CreativeService } from '../services/creative.service';

export const directAdResolvers = {
  JSON: GraphQLJSON,
  
  Query: {
    // Network
    network: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      return prisma.network.findUnique({ where: { id } });
    },
    networks: async (_parent: unknown, _args: unknown, { prisma }: Context) => {
      return prisma.network.findMany();
    },

    // Advertisers
    directAdvertiser: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      const advertiserService = new AdvertiserService(prisma);
      return advertiserService.getAdvertiserDetail(id);
    },
    directAdvertisers: async (
      _parent: unknown,
      { networkId, status, search }: { networkId: string; status?: string; search?: string },
      { prisma }: Context
    ) => {
      const advertiserService = new AdvertiserService(prisma);
      return advertiserService.getAdvertisers({
        networkId,
        status: status as any,
        search,
      });
    },

    // Zones
    zone: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      const zoneService = new ZoneService(prisma);
      return zoneService.getZoneDetail(id);
    },
    zones: async (
      _parent: unknown,
      { networkId, style, search }: { networkId: string; style?: string; search?: string },
      { prisma }: Context
    ) => {
      const zoneService = new ZoneService(prisma);
      return zoneService.getZones({
        networkId,
        style: style as any,
        search,
      });
    },
    zoneAvailability: async (
      _parent: unknown,
      { zoneId, startDate, endDate }: { zoneId: string; startDate: string; endDate: string },
      { prisma }: Context
    ) => {
      const zoneService = new ZoneService(prisma);
      return zoneService.calculateAvailability(zoneId, new Date(startDate), new Date(endDate));
    },

    // Campaigns
    directCampaign: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      const campaignService = new CampaignService(prisma);
      return campaignService.getCampaignDetail(id);
    },
    directCampaigns: async (
      _parent: unknown,
      { networkId, advertiserId, status, search, startDateFrom, startDateTo, endDateFrom, endDateTo }: {
        networkId?: string;
        advertiserId?: string;
        status?: string;
        search?: string;
        startDateFrom?: string;
        startDateTo?: string;
        endDateFrom?: string;
        endDateTo?: string;
      },
      { prisma }: Context
    ) => {
      const campaignService = new CampaignService(prisma);
      return campaignService.getCampaigns({
        networkId,
        advertiserId,
        status: status as any,
        search,
        startDateFrom: startDateFrom ? new Date(startDateFrom) : undefined,
        startDateTo: startDateTo ? new Date(startDateTo) : undefined,
        endDateFrom: endDateFrom ? new Date(endDateFrom) : undefined,
        endDateTo: endDateTo ? new Date(endDateTo) : undefined,
      });
    },
    campaignFeed: async (
      _parent: unknown,
      { networkId, tab }: { networkId: string; tab: 'STARTING' | 'ENDING_SOON' | 'ENDED' },
      { prisma }: Context
    ) => {
      const campaignService = new CampaignService(prisma);
      const now = new Date();
      const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

      if (tab === 'STARTING') {
        // Campaigns starting within next 7 days
        return campaignService.getCampaigns({
          networkId,
          status: 'ACTIVE' as any,
          startDateFrom: now,
          startDateTo: sevenDaysFromNow,
        });
      } else if (tab === 'ENDING_SOON') {
        // Campaigns ending within next 7 days (Requirement 1.3)
        return campaignService.getCampaigns({
          networkId,
          status: 'ACTIVE' as any,
          endDateFrom: now,
          endDateTo: sevenDaysFromNow,
        });
      } else if (tab === 'ENDED') {
        // Campaigns that have ended
        return campaignService.getCampaigns({
          networkId,
          status: 'COMPLETED' as any,
          endDateTo: now,
        });
      }

      return [];
    },

    // Creatives
    adCreative: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      return prisma.adCreative.findUnique({ 
        where: { id },
        include: {
          campaign: {
            include: {
              advertiser: true,
            },
          },
        },
      });
    },
    adCreatives: async (_parent: unknown, { campaignId }: { campaignId: string }, { prisma }: Context) => {
      const creativeService = new CreativeService(prisma);
      return creativeService.getCreatives({ campaignId });
    },

    // Zone Bookings
    zoneBooking: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      return prisma.zoneBooking.findUnique({ where: { id } });
    },
    zoneBookings: async (_parent: unknown, { campaignId }: { campaignId?: string }, { prisma }: Context) => {
      return prisma.zoneBooking.findMany({
        where: campaignId ? { campaignId } : {},
      });
    },
    zoneBookingsByZone: async (_parent: unknown, { zoneId }: { zoneId: string }, { prisma }: Context) => {
      return prisma.zoneBooking.findMany({ where: { zoneId } });
    },

    // Metrics
    directMetrics: async (
      _parent: unknown,
      {
        campaignId,
        zoneId,
        startDate,
        endDate,
      }: { campaignId?: string; zoneId?: string; startDate?: string; endDate?: string },
      { prisma }: Context
    ) => {
      return prisma.directMetric.findMany({
        where: {
          ...(campaignId && { campaignId }),
          ...(zoneId && { zoneId }),
          ...(startDate &&
            endDate && {
              date: {
                gte: new Date(startDate),
                lte: new Date(endDate),
              },
            }),
        },
      });
    },

    // Valet
    valetRequest: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      return prisma.valetRequest.findUnique({ where: { id } });
    },
    valetRequests: async (
      _parent: unknown,
      { networkId, status }: { networkId: string; status?: string },
      { prisma }: Context
    ) => {
      return prisma.valetRequest.findMany({
        where: {
          networkId,
          ...(status && { status: status as any }),
        },
      });
    },
  },

  Mutation: {
    // Network
    createNetwork: async (_parent: unknown, { input }: { input: any }, { prisma }: Context) => {
      return prisma.network.create({ data: input });
    },

    // Advertisers
    createDirectAdvertiser: async (_parent: unknown, { input }: { input: any }, { prisma }: Context) => {
      const advertiserService = new AdvertiserService(prisma);
      return advertiserService.createAdvertiser(input);
    },
    updateDirectAdvertiser: async (_parent: unknown, { id, input }: { id: string; input: any }, { prisma }: Context) => {
      const advertiserService = new AdvertiserService(prisma);
      return advertiserService.updateAdvertiser(id, input);
    },
    deleteDirectAdvertiser: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      // Get all campaigns for this advertiser
      const campaigns = await prisma.directCampaign.findMany({
        where: { advertiserId: id },
        select: { id: true },
      });

      // Delete all related data for each campaign
      for (const campaign of campaigns) {
        await prisma.directMetric.deleteMany({ where: { campaignId: campaign.id } });
        await prisma.adCreative.deleteMany({ where: { campaignId: campaign.id } });
        await prisma.zoneBooking.deleteMany({ where: { campaignId: campaign.id } });
      }

      // Delete all campaigns
      await prisma.directCampaign.deleteMany({ where: { advertiserId: id } });

      // Finally delete the advertiser
      await prisma.directAdvertiser.delete({ where: { id } });
      return true;
    },

    // Zones
    createZone: async (_parent: unknown, { input }: { input: any }, { prisma }: Context) => {
      const zoneService = new ZoneService(prisma);
      return zoneService.createZone(input);
    },
    updateZone: async (_parent: unknown, { id, input }: { id: string; input: any }, { prisma }: Context) => {
      const zoneService = new ZoneService(prisma);
      return zoneService.updateZone(id, input);
    },
    deleteZone: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      // Delete related records first to respect foreign key constraints
      await prisma.directMetric.deleteMany({ where: { zoneId: id } });
      await prisma.zoneBooking.deleteMany({ where: { zoneId: id } });
      
      // Now delete the zone
      await prisma.zone.delete({ where: { id } });
      return true;
    },

    // Campaigns
    createDirectCampaign: async (_parent: unknown, { input }: { input: any }, { prisma }: Context) => {
      const campaignService = new CampaignService(prisma);
      return campaignService.createCampaign({
        ...input,
        startDate: new Date(input.startDate),
        endDate: new Date(input.endDate),
      });
    },
    updateDirectCampaign: async (_parent: unknown, { id, input }: { id: string; input: any }, { prisma }: Context) => {
      const campaignService = new CampaignService(prisma);
      return campaignService.updateCampaign(id, {
        ...input,
        ...(input.startDate && { startDate: new Date(input.startDate) }),
        ...(input.endDate && { endDate: new Date(input.endDate) }),
      });
    },
    assignZonesToCampaign: async (
      _parent: unknown,
      { campaignId, zoneBookings }: { campaignId: string; zoneBookings: any[] },
      { prisma }: Context
    ) => {
      const campaignService = new CampaignService(prisma);
      return campaignService.assignZones(campaignId, zoneBookings);
    },
    updateDirectCampaignStatus: async (
      _parent: unknown,
      { id, status }: { id: string; status: string },
      { prisma }: Context
    ) => {
      const campaignService = new CampaignService(prisma);
      return campaignService.updateStatus(id, status as any);
    },
    deleteDirectCampaign: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      // Delete related records first to respect foreign key constraints
      await prisma.directMetric.deleteMany({ where: { campaignId: id } });
      await prisma.adCreative.deleteMany({ where: { campaignId: id } });
      await prisma.zoneBooking.deleteMany({ where: { campaignId: id } });
      
      // Now delete the campaign
      await prisma.directCampaign.delete({ where: { id } });
      return true;
    },

    // Creatives
    createAdCreative: async (_parent: unknown, { input }: { input: any }, { prisma }: Context) => {
      const creativeService = new CreativeService(prisma);
      return creativeService.createCreative(input);
    },
    updateAdCreative: async (_parent: unknown, { id, input }: { id: string; input: any }, { prisma }: Context) => {
      const creativeService = new CreativeService(prisma);
      return creativeService.updateCreative(id, input);
    },
    deleteAdCreative: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      const creativeService = new CreativeService(prisma);
      return creativeService.deleteCreative(id);
    },

    // Zone Bookings
    createZoneBooking: async (_parent: unknown, { input }: { input: any }, { prisma }: Context) => {
      return prisma.zoneBooking.create({ data: input });
    },
    updateZoneBooking: async (_parent: unknown, { id, input }: { id: string; input: any }, { prisma }: Context) => {
      return prisma.zoneBooking.update({
        where: { id },
        data: input,
      });
    },
    deleteZoneBooking: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      await prisma.zoneBooking.delete({ where: { id } });
      return true;
    },

    // Valet
    createValetRequest: async (_parent: unknown, { input }: { input: any }, { prisma }: Context) => {
      return prisma.valetRequest.create({
        data: {
          ...input,
          status: 'PENDING',
        },
      });
    },
    updateValetRequest: async (_parent: unknown, { id, input }: { id: string; input: any }, { prisma }: Context) => {
      return prisma.valetRequest.update({
        where: { id },
        data: input,
      });
    },
    deleteValetRequest: async (_parent: unknown, { id }: { id: string }, { prisma }: Context) => {
      await prisma.valetRequest.delete({ where: { id } });
      return true;
    },
  },

  // Field resolvers
  DirectAdvertiser: {
    network: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.network.findUnique({ where: { id: parent.networkId } });
    },
    campaigns: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.directCampaign.findMany({ where: { advertiserId: parent.id } });
    },
  },

  Zone: {
    network: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.network.findUnique({ where: { id: parent.networkId } });
    },
    zoneBookings: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.zoneBooking.findMany({ where: { zoneId: parent.id } });
    },
    metrics: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.directMetric.findMany({ where: { zoneId: parent.id } });
    },
  },

  DirectCampaign: {
    startDate: (parent: any) => {
      if (!parent.startDate) return null;
      // If it's already a string, return it
      if (typeof parent.startDate === 'string') return parent.startDate;
      // If it's a Date object, convert to ISO string
      if (parent.startDate instanceof Date) return parent.startDate.toISOString();
      // If it's a Prisma DateTime, convert to ISO string
      return new Date(parent.startDate).toISOString();
    },
    endDate: (parent: any) => {
      if (!parent.endDate) return null;
      // If it's already a string, return it
      if (typeof parent.endDate === 'string') return parent.endDate;
      // If it's a Date object, convert to ISO string
      if (parent.endDate instanceof Date) return parent.endDate.toISOString();
      // If it's a Prisma DateTime, convert to ISO string
      return new Date(parent.endDate).toISOString();
    },
    targeting: (parent: any) => {
      if (!parent.targeting) return null;
      // If it's already an object, return it
      if (typeof parent.targeting === 'object' && !(parent.targeting instanceof Date)) {
        return parent.targeting;
      }
      // If it's a JSON string, parse it
      if (typeof parent.targeting === 'string') {
        try {
          return JSON.parse(parent.targeting);
        } catch (e) {
          console.error('Error parsing targeting JSON:', e);
          return null;
        }
      }
      return null;
    },
    createdAt: (parent: any) => {
      if (!parent.createdAt) return null;
      if (typeof parent.createdAt === 'string') return parent.createdAt;
      if (parent.createdAt instanceof Date) return parent.createdAt.toISOString();
      return new Date(parent.createdAt).toISOString();
    },
    updatedAt: (parent: any) => {
      if (!parent.updatedAt) return null;
      if (typeof parent.updatedAt === 'string') return parent.updatedAt;
      if (parent.updatedAt instanceof Date) return parent.updatedAt.toISOString();
      return new Date(parent.updatedAt).toISOString();
    },
    network: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.network.findUnique({ where: { id: parent.networkId } });
    },
    advertiser: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.directAdvertiser.findUnique({ where: { id: parent.advertiserId } });
    },
    zoneBookings: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.zoneBooking.findMany({ where: { campaignId: parent.id } });
    },
    creatives: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.adCreative.findMany({ where: { campaignId: parent.id } });
    },
    metrics: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.directMetric.findMany({ where: { campaignId: parent.id } });
    },
  },

  AdCreative: {
    campaign: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.directCampaign.findUnique({ where: { id: parent.campaignId } });
    },
  },

  ZoneBooking: {
    campaign: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.directCampaign.findUnique({ where: { id: parent.campaignId } });
    },
    zone: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.zone.findUnique({ where: { id: parent.zoneId } });
    },
  },

  DirectMetric: {
    date: (parent: any) => {
      if (!parent.date) return null;
      if (typeof parent.date === 'string') return parent.date;
      if (parent.date instanceof Date) return parent.date.toISOString();
      return new Date(parent.date).toISOString();
    },
    createdAt: (parent: any) => {
      if (!parent.createdAt) return null;
      if (typeof parent.createdAt === 'string') return parent.createdAt;
      if (parent.createdAt instanceof Date) return parent.createdAt.toISOString();
      return new Date(parent.createdAt).toISOString();
    },
    campaign: async (parent: any, _args: unknown, { prisma }: Context) => {
      if (!parent.campaignId) return null;
      return prisma.directCampaign.findUnique({ where: { id: parent.campaignId } });
    },
    zone: async (parent: any, _args: unknown, { prisma }: Context) => {
      if (!parent.zoneId) return null;
      return prisma.zone.findUnique({ where: { id: parent.zoneId } });
    },
    ctr: (parent: any) => {
      if (parent.impressions === 0) return 0;
      return (parent.clicks / parent.impressions) * 100;
    },
  },

  ValetRequest: {
    network: async (parent: any, _args: unknown, { prisma }: Context) => {
      return prisma.network.findUnique({ where: { id: parent.networkId } });
    },
  },
};
