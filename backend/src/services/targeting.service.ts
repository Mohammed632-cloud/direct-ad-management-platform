/**
 * Targeting Service
 * Feature: direct-ad-management
 * Handles campaign targeting logic (geo, device, schedule, keywords)
 */

import UAParser from 'ua-parser-js';
import geoip from 'geoip-lite';

export interface DeviceInfo {
  type: 'desktop' | 'mobile' | 'tablet';
  browser?: string;
  os?: string;
}

export interface GeoInfo {
  country?: string;
  region?: string;
  city?: string;
  ll?: [number, number]; // [latitude, longitude]
}

export interface GeoTarget {
  type: 'country' | 'region' | 'city' | 'zipCode';
  value: string;
  radius?: number;
  name?: string;
  coordinates?: [number, number]; // For radius calculations
}

export interface CampaignTargeting {
  geo?: {
    include?: GeoTarget[];
    exclude?: GeoTarget[];
  };
  device?: {
    types: ('desktop' | 'mobile' | 'tablet')[];
  };
  schedule?: {
    daysOfWeek?: number[]; // 0=Sunday, 6=Saturday
  };
  keywords?: {
    include?: string[];
    exclude?: string[];
    exclusive?: boolean;
  };
}

export class TargetingService {
  /**
   * Parse device information from User-Agent string
   * Requirements: Device targeting
   */
  parseDevice(userAgent: string): DeviceInfo {
    const parser = new UAParser(userAgent);
    const device = parser.getDevice();

    let type: 'desktop' | 'mobile' | 'tablet' = 'desktop';

    if (device.type === 'mobile') {
      type = 'mobile';
    } else if (device.type === 'tablet') {
      type = 'tablet';
    }

    return {
      type,
      browser: parser.getBrowser().name,
      os: parser.getOS().name,
    };
  }

  /**
   * Get geographic information from IP address
   * Requirements: Geotargeting
   */
  getGeoFromIP(ipAddress: string): GeoInfo | null {
    // Handle localhost and private IPs
    if (
      ipAddress === '127.0.0.1' ||
      ipAddress === '::1' ||
      ipAddress === 'localhost' ||
      ipAddress?.startsWith('192.168.') ||
      ipAddress?.startsWith('10.') ||
      ipAddress?.startsWith('172.')
    ) {
      return null;
    }

    const geo = geoip.lookup(ipAddress);

    if (!geo) {
      return null;
    }

    return {
      country: geo.country,
      region: geo.region,
      city: geo.city,
      ll: geo.ll,
    };
  }

  /**
   * Calculate distance between two coordinates (Haversine formula)
   * Requirements: Geotargeting with radius
   */
  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 3959; // Earth's radius in miles
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) *
        Math.cos(this.toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  /**
   * Check if geo matches targeting criteria
   * Requirements: Geotargeting
   */
  matchesGeoTargeting(
    geoInfo: GeoInfo | null,
    geoTargeting: { include?: GeoTarget[]; exclude?: GeoTarget[] }
  ): boolean {
    if (!geoInfo) {
      // No geo info available - allow by default unless targeting is specified
      if (geoTargeting.include && geoTargeting.include.length > 0) {
        return false; // Has geo targeting but no geo info
      }
      return true;
    }

    // Check exclusions first
    if (geoTargeting.exclude) {
      for (const target of geoTargeting.exclude) {
        if (this.matchesGeoTarget(geoInfo, target)) {
          return false; // Excluded
        }
      }
    }

    // Check inclusions
    if (geoTargeting.include && geoTargeting.include.length > 0) {
      for (const target of geoTargeting.include) {
        if (this.matchesGeoTarget(geoInfo, target)) {
          return true; // Matched inclusion
        }
      }
      return false; // No inclusion matched
    }

    return true; // No targeting specified
  }

  private matchesGeoTarget(geoInfo: GeoInfo, target: GeoTarget): boolean {
    switch (target.type) {
      case 'country':
        return geoInfo.country === target.value;

      case 'region':
        return geoInfo.region === target.value;

      case 'city':
        if (geoInfo.city?.toLowerCase() !== target.value.toLowerCase()) {
          return false;
        }
        // Check radius if specified
        if (target.radius && target.coordinates && geoInfo.ll) {
          const distance = this.calculateDistance(
            geoInfo.ll[0],
            geoInfo.ll[1],
            target.coordinates[0],
            target.coordinates[1]
          );
          return distance <= target.radius;
        }
        return true;

      case 'zipCode':
        // Note: geoip-lite doesn't provide zip codes
        // Would need a more detailed geo database for this
        return false;

      default:
        return false;
    }
  }

  /**
   * Check if device matches targeting criteria
   * Requirements: Device targeting
   */
  matchesDeviceTargeting(
    deviceInfo: DeviceInfo,
    deviceTargeting: { types: string[] }
  ): boolean {
    if (!deviceTargeting.types || deviceTargeting.types.length === 0) {
      return true; // No device targeting
    }

    // Normalize device types to lowercase for comparison
    const normalizedTargetTypes = deviceTargeting.types.map(t => t.toLowerCase());
    return normalizedTargetTypes.includes(deviceInfo.type.toLowerCase());
  }

  /**
   * Check if current day matches targeting criteria
   * Requirements: Day targeting
   */
  matchesDayTargeting(
    timestamp: Date,
    dayTargeting: { daysOfWeek?: number[] }
  ): boolean {
    if (!dayTargeting.daysOfWeek || dayTargeting.daysOfWeek.length === 0) {
      return true; // No day targeting
    }

    const dayOfWeek = timestamp.getDay(); // 0=Sunday, 6=Saturday
    return dayTargeting.daysOfWeek.includes(dayOfWeek);
  }

  /**
   * Check if current time matches campaign time window
   * Requirements: Time targeting
   */
  matchesTimeTargeting(timestamp: Date, startTime?: string, endTime?: string): boolean {
    if (!startTime && !endTime) {
      return true; // No time targeting
    }

    const currentTime = timestamp.getHours() * 60 + timestamp.getMinutes();

    if (startTime) {
      const [startHour, startMin] = startTime.split(':').map(Number);
      const startMinutes = startHour * 60 + startMin;
      if (currentTime < startMinutes) {
        return false;
      }
    }

    if (endTime) {
      const [endHour, endMin] = endTime.split(':').map(Number);
      const endMinutes = endHour * 60 + endMin;
      if (currentTime > endMinutes) {
        return false;
      }
    }

    return true;
  }

  /**
   * Check if page keywords match targeting criteria
   * Requirements: Keyword targeting
   */
  matchesKeywordTargeting(
    pageKeywords: string[],
    keywordTargeting: {
      include?: string[];
      exclude?: string[];
      exclusive?: boolean;
    }
  ): boolean {
    // Normalize keywords to lowercase
    const normalizedPageKeywords = pageKeywords.map((k) => k.toLowerCase());

    // Check exclusions first
    if (keywordTargeting.exclude && keywordTargeting.exclude.length > 0) {
      for (const keyword of keywordTargeting.exclude) {
        if (normalizedPageKeywords.includes(keyword.toLowerCase())) {
          return false; // Excluded keyword found
        }
      }
    }

    // Check inclusions
    if (keywordTargeting.include && keywordTargeting.include.length > 0) {
      const hasMatch = keywordTargeting.include.some((keyword) =>
        normalizedPageKeywords.includes(keyword.toLowerCase())
      );

      if (keywordTargeting.exclusive) {
        // Exclusive mode: MUST match at least one keyword
        return hasMatch;
      } else {
        // Non-exclusive: if keywords specified, prefer matches but allow others
        return true;
      }
    }

    return true; // No keyword targeting
  }

  /**
   * Check if campaign matches all targeting criteria
   * Requirements: Combined targeting
   */
  matchesTargeting(
    targeting: CampaignTargeting | null,
    context: {
      deviceInfo: DeviceInfo;
      geoInfo: GeoInfo | null;
      timestamp: Date;
      startTime?: string;
      endTime?: string;
      pageKeywords: string[];
    }
  ): boolean {
    if (!targeting) {
      return true; // No targeting specified
    }

    // Check geo targeting
    if (targeting.geo) {
      if (!this.matchesGeoTargeting(context.geoInfo, targeting.geo)) {
        return false;
      }
    }

    // Check device targeting
    if (targeting.device) {
      if (!this.matchesDeviceTargeting(context.deviceInfo, targeting.device)) {
        return false;
      }
    }

    // Check day targeting
    if (targeting.schedule) {
      if (!this.matchesDayTargeting(context.timestamp, targeting.schedule)) {
        return false;
      }
    }

    // Check time targeting
    if (!this.matchesTimeTargeting(context.timestamp, context.startTime, context.endTime)) {
      return false;
    }

    // Check keyword targeting
    if (targeting.keywords) {
      if (!this.matchesKeywordTargeting(context.pageKeywords, targeting.keywords)) {
        return false;
      }
    }

    return true; // All targeting criteria matched
  }
}
