import { PrismaClient, CreativeType, CreativeStatus } from '@prisma/client';

export class CreativeService {
  constructor(private prisma: PrismaClient) {}

  async getCreative(id: string) {
    return this.prisma.adCreative.findUnique({
      where: { id },
      include: {
        campaign: true,
      },
    });
  }

  async getCreatives(filters?: {
    campaignId?: string;
    type?: CreativeType;
    status?: CreativeStatus;
  }) {
    return this.prisma.adCreative.findMany({
      where: filters,
      include: {
        campaign: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createCreative(data: {
    campaignId: string;
    type: CreativeType;
    dimensions: string;
    clickUrl?: string | null;
    assetUrl?: string | null;
    htmlBlob?: string | null;
    scriptContent?: string | null;
    videoUrl?: string | null;
    posterUrl?: string | null;
    duration?: number | null;
    autoplay?: boolean | null;
    muted?: boolean | null;
    controls?: boolean | null;
    status?: CreativeStatus;
  }) {
    return this.prisma.adCreative.create({
      data: {
        campaignId: data.campaignId,
        type: data.type,
        dimensions: data.dimensions,
        clickUrl: data.clickUrl || null,
        assetUrl: data.assetUrl || null,
        htmlBlob: data.htmlBlob || null,
        scriptContent: data.scriptContent || null,
        videoUrl: data.videoUrl || null,
        posterUrl: data.posterUrl || null,
        duration: data.duration || null,
        autoplay: data.autoplay || null,
        muted: data.muted || null,
        controls: data.controls || null,
        status: data.status || 'ACTIVE',
      },
      include: {
        campaign: true,
      },
    });
  }

  async updateCreative(
    id: string,
    data: {
      type?: CreativeType;
      dimensions?: string;
      clickUrl?: string | null;
      assetUrl?: string | null;
      htmlBlob?: string | null;
      scriptContent?: string | null;
      videoUrl?: string | null;
      posterUrl?: string | null;
      duration?: number | null;
      autoplay?: boolean | null;
      muted?: boolean | null;
      controls?: boolean | null;
      status?: CreativeStatus;
    }
  ) {
    return this.prisma.adCreative.update({
      where: { id },
      data,
      include: {
        campaign: true,
      },
    });
  }

  async deleteCreative(id: string) {
    return this.prisma.adCreative.delete({
      where: { id },
    });
  }

  async getCreativeMetrics(creativeId: string, startDate?: Date, endDate?: Date) {
    const creative = await this.prisma.adCreative.findUnique({
      where: { id: creativeId },
      include: {
        campaign: {
          include: {
            metrics: {
              where: {
                date: {
                  ...(startDate && { gte: startDate }),
                  ...(endDate && { lte: endDate }),
                },
              },
            },
          },
        },
      },
    });

    if (!creative) return null;

    const metrics = creative.campaign.metrics;
    const totals = metrics.reduce(
      (acc, metric) => ({
        impressions: acc.impressions + metric.impressions,
        clicks: acc.clicks + metric.clicks,
      }),
      { impressions: 0, clicks: 0 }
    );

    return {
      creative,
      metrics,
      totals,
      ctr: totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0,
    };
  }
}
