import { PrismaClient } from '@prisma/client';

export class AdvertiserService {
  constructor(private prisma: PrismaClient) {}

  async getAdvertiser(id: string) {
    return this.prisma.directAdvertiser.findUnique({
      where: { id },
      include: {
        campaigns: true,
        network: true,
      },
    });
  }

  async getAdvertiserDetail(id: string) {
    return this.prisma.directAdvertiser.findUnique({
      where: { id },
      include: {
        campaigns: true,
        network: true,
      },
    });
  }

  async getAdvertisers(options?: {
    networkId?: string;
    status?: string;
    search?: string;
  }) {
    const where: any = {};
    
    if (options?.networkId) {
      where.networkId = options.networkId;
    }
    
    if (options?.status) {
      where.status = options.status;
    }
    
    if (options?.search) {
      where.name = {
        contains: options.search,
        mode: 'insensitive',
      };
    }
    
    return this.prisma.directAdvertiser.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      include: {
        campaigns: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createAdvertiser(data: {
    name: string;
    email?: string;
    phone?: string;
    company?: string;
    networkId: string;
    status?: string;
    createdBy: string;
  }) {
    return this.prisma.directAdvertiser.create({
      data: {
        name: data.name,
        networkId: data.networkId,
        status: (data.status as any) || 'ACTIVE',
        createdBy: data.createdBy,
      },
      include: {
        campaigns: true,
      },
    });
  }

  async updateAdvertiser(
    id: string,
    data: {
      name?: string;
      email?: string;
      phone?: string;
      company?: string;
      status?: string;
    }
  ) {
    return this.prisma.directAdvertiser.update({
      where: { id },
      data: {
        name: data.name,
        status: data.status as any,
      },
      include: {
        campaigns: true,
      },
    });
  }

  async deleteAdvertiser(id: string) {
    return this.prisma.directAdvertiser.delete({
      where: { id },
    });
  }
}
