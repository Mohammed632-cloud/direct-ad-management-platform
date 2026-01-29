import { PrismaClient, DirectCampaignStatus } from '@prisma/client';

export class CampaignService {
  constructor(private prisma: PrismaClient) {}

  async getCampaign(id: string) {
    return this.prisma.directCampaign.findUnique({
      where: { id },
      include: {
        advertiser: true,
        creatives: true,
        zoneBookings: {
          include: {
            zone: true,
          },
        },
      },
    });
  }

  async getCampaigns(filters?: {
    networkId?: string;
    advertiserId?: string;
    status?: DirectCampaignStatus;
  }) {
    return this.prisma.directCampaign.findMany({
      where: filters,
      include: {
        advertiser: true,
        creatives: true,
        zoneBookings: {
          include: {
            zone: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createCampaign(data: {
    name: string;
    advertiserId: string;
    networkId: string;
    startDate: Date;
    endDate: Date;
    startTime?: string;
    endTime?: string;
    capType?: string;
    capValue?: number;
    weight?: number;
    status?: DirectCampaignStatus;
    targeting?: any;
  }) {
    return this.prisma.directCampaign.create({
      data: {
        name: data.name,
        advertiserId: data.advertiserId,
        networkId: data.networkId,
        startDate: data.startDate,
        endDate: data.endDate,
        startTime: data.startTime,
        endTime: data.endTime,
        capType: data.capType as any,
        capValue: data.capValue,
        weight: data.weight || 5,
        status: data.status || 'DRAFT',
        targeting: data.targeting ? JSON.stringify(data.targeting) : null,
      },
      include: {
        advertiser: true,
        creatives: true,
      },
    });
  }

  async updateCampaign(
    id: string,
    data: {
      name?: string;
      startDate?: Date;
      endDate?: Date;
      startTime?: string;
      endTime?: string;
      capType?: string;
      capValue?: number;
      weight?: number;
      status?: DirectCampaignStatus;
      targeting?: any;
    }
  ) {
    const updateData: any = {};
    if (data.name !== undefined) updateData.name = data.name;
    if (data.startDate !== undefined) updateData.startDate = data.startDate;
    if (data.endDate !== undefined) updateData.endDate = data.endDate;
    if (data.startTime !== undefined) updateData.startTime = data.startTime;
    if (data.endTime !== undefined) updateData.endTime = data.endTime;
    if (data.capType !== undefined) updateData.capType = data.capType as any;
    if (data.capValue !== undefined) updateData.capValue = data.capValue;
    if (data.weight !== undefined) updateData.weight = data.weight;
    if (data.status !== undefined) updateData.status = data.status;
    if (data.targeting !== undefined) updateData.targeting = data.targeting ? JSON.stringify(data.targeting) : null;

    return this.prisma.directCampaign.update({
      where: { id },
      data: updateData,
      include: {
        advertiser: true,
        creatives: true,
      },
    });
  }

  async deleteCampaign(id: string) {
    return this.prisma.directCampaign.delete({
      where: { id },
    });
  }

  async assignZones(campaignId: string, zoneBookings: Array<{
    zoneId: string;
    allocationPercentage: number;
    deliveryType: string;
  }>) {
    // First, delete existing zone bookings for this campaign
    await this.prisma.zoneBooking.deleteMany({
      where: { campaignId },
    });

    // Then create new zone bookings
    const createdBookings = await Promise.all(
      zoneBookings.map((booking) =>
        this.prisma.zoneBooking.create({
          data: {
            campaignId,
            zoneId: booking.zoneId,
            allocationPercentage: booking.allocationPercentage,
            deliveryType: booking.deliveryType as any,
          },
          include: {
            zone: true,
          },
        })
      )
    );

    // Return the updated campaign with zone bookings
    return this.prisma.directCampaign.findUnique({
      where: { id: campaignId },
      include: {
        advertiser: true,
        creatives: true,
        zoneBookings: {
          include: {
            zone: true,
          },
        },
      },
    });
  }

  async updateStatus(id: string, status: DirectCampaignStatus) {
    return this.prisma.directCampaign.update({
      where: { id },
      data: { status },
      include: {
        advertiser: true,
        creatives: true,
        zoneBookings: {
          include: {
            zone: true,
          },
        },
      },
    });
  }

  async getCampaignMetrics(campaignId: string, startDate?: Date, endDate?: Date) {
    const where: any = { campaignId };
    
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = startDate;
      if (endDate) where.date.lte = endDate;
    }

    const metrics = await this.prisma.directMetric.findMany({
      where,
      orderBy: { date: 'asc' },
    });

    const totals = metrics.reduce(
      (acc, metric) => ({
        impressions: acc.impressions + metric.impressions,
        clicks: acc.clicks + metric.clicks,
      }),
      { impressions: 0, clicks: 0 }
    );

    return {
      metrics,
      totals,
      ctr: totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0,
    };
  }
}
