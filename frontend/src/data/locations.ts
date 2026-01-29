/**
 * Location Database for Geotargeting
 * Includes countries and major cities with coordinates and reach estimates
 */

export interface Location {
  id: string;
  name: string;
  type: 'country' | 'region' | 'city';
  code: string; // ISO code for countries, state code for regions
  coordinates: [number, number]; // [latitude, longitude]
  reach?: number; // Estimated population/reach
  country?: string; // Parent country for cities/regions
  bounds?: [[number, number], [number, number]]; // [[south, west], [north, east]]
}

export const COUNTRIES: Location[] = [
  {
    id: 'US',
    name: 'United States',
    type: 'country',
    code: 'US',
    coordinates: [37.0902, -95.7129],
    reach: 331000000,
    bounds: [[24.396308, -125.0], [49.384358, -66.93457]],
  },
  {
    id: 'CA',
    name: 'Canada',
    type: 'country',
    code: 'CA',
    coordinates: [56.1304, -106.3468],
    reach: 38000000,
    bounds: [[41.6765, -141.0], [83.1139, -52.6194]],
  },
  {
    id: 'GB',
    name: 'United Kingdom',
    type: 'country',
    code: 'GB',
    coordinates: [55.3781, -3.436],
    reach: 67000000,
    bounds: [[49.9, -8.18], [60.85, 1.76]],
  },
  {
    id: 'AU',
    name: 'Australia',
    type: 'country',
    code: 'AU',
    coordinates: [-25.2744, 133.7751],
    reach: 25000000,
    bounds: [[-43.6345, 113.338], [-10.6681, 153.569]],
  },
  {
    id: 'DE',
    name: 'Germany',
    type: 'country',
    code: 'DE',
    coordinates: [51.1657, 10.4515],
    reach: 83000000,
    bounds: [[47.27, 5.87], [55.06, 15.04]],
  },
  {
    id: 'FR',
    name: 'France',
    type: 'country',
    code: 'FR',
    coordinates: [46.2276, 2.2137],
    reach: 67000000,
    bounds: [[41.33, -5.14], [51.09, 9.56]],
  },
  {
    id: 'IT',
    name: 'Italy',
    type: 'country',
    code: 'IT',
    coordinates: [41.8719, 12.5674],
    reach: 60000000,
    bounds: [[36.65, 6.63], [47.09, 18.52]],
  },
  {
    id: 'ES',
    name: 'Spain',
    type: 'country',
    code: 'ES',
    coordinates: [40.4637, -3.7492],
    reach: 47000000,
    bounds: [[36.0, -9.3], [43.79, 3.32]],
  },
  {
    id: 'MX',
    name: 'Mexico',
    type: 'country',
    code: 'MX',
    coordinates: [23.6345, -102.5528],
    reach: 128000000,
    bounds: [[14.54, -118.45], [32.72, -86.71]],
  },
  {
    id: 'BR',
    name: 'Brazil',
    type: 'country',
    code: 'BR',
    coordinates: [-14.235, -51.9253],
    reach: 212000000,
    bounds: [[-33.75, -73.99], [5.27, -34.79]],
  },
  {
    id: 'JP',
    name: 'Japan',
    type: 'country',
    code: 'JP',
    coordinates: [36.2048, 138.2529],
    reach: 126000000,
    bounds: [[24.25, 122.93], [45.52, 153.99]],
  },
  {
    id: 'IN',
    name: 'India',
    type: 'country',
    code: 'IN',
    coordinates: [20.5937, 78.9629],
    reach: 1380000000,
    bounds: [[6.75, 68.18], [35.51, 97.4]],
  },
  {
    id: 'CN',
    name: 'China',
    type: 'country',
    code: 'CN',
    coordinates: [35.8617, 104.1954],
    reach: 1400000000,
    bounds: [[18.16, 73.5], [53.56, 135.08]],
  },
];

export const US_CITIES: Location[] = [
  {
    id: 'US-NYC',
    name: 'New York City',
    type: 'city',
    code: 'NYC',
    coordinates: [40.7128, -74.006],
    reach: 8400000,
    country: 'US',
    bounds: [[40.4774, -74.2591], [40.9176, -73.7004]],
  },
  {
    id: 'US-LA',
    name: 'Los Angeles',
    type: 'city',
    code: 'LA',
    coordinates: [34.0522, -118.2437],
    reach: 4000000,
    country: 'US',
    bounds: [[33.7037, -118.6682], [34.3373, -118.1553]],
  },
  {
    id: 'US-CHI',
    name: 'Chicago',
    type: 'city',
    code: 'CHI',
    coordinates: [41.8781, -87.6298],
    reach: 2700000,
    country: 'US',
    bounds: [[41.6445, -87.9401], [42.0231, -87.5238]],
  },
  {
    id: 'US-HOU',
    name: 'Houston',
    type: 'city',
    code: 'HOU',
    coordinates: [29.7604, -95.3698],
    reach: 2300000,
    country: 'US',
    bounds: [[29.5234, -95.8243], [30.1104, -95.0145]],
  },
  {
    id: 'US-PHX',
    name: 'Phoenix',
    type: 'city',
    code: 'PHX',
    coordinates: [33.4484, -112.074],
    reach: 1700000,
    country: 'US',
    bounds: [[33.2943, -112.3236], [33.9237, -111.9259]],
  },
  {
    id: 'US-PHI',
    name: 'Philadelphia',
    type: 'city',
    code: 'PHI',
    coordinates: [39.9526, -75.1652],
    reach: 1600000,
    country: 'US',
    bounds: [[39.8671, -75.2803], [40.1379, -74.9558]],
  },
  {
    id: 'US-SA',
    name: 'San Antonio',
    type: 'city',
    code: 'SA',
    coordinates: [29.4241, -98.4936],
    reach: 1500000,
    country: 'US',
    bounds: [[29.2138, -98.7698], [29.6493, -98.2953]],
  },
  {
    id: 'US-SD',
    name: 'San Diego',
    type: 'city',
    code: 'SD',
    coordinates: [32.7157, -117.1611],
    reach: 1400000,
    country: 'US',
    bounds: [[32.5343, -117.2713], [33.1143, -116.9083]],
  },
  {
    id: 'US-DAL',
    name: 'Dallas',
    type: 'city',
    code: 'DAL',
    coordinates: [32.7767, -96.797],
    reach: 1300000,
    country: 'US',
    bounds: [[32.6178, -96.9989], [33.0237, -96.4637]],
  },
  {
    id: 'US-SJ',
    name: 'San Jose',
    type: 'city',
    code: 'SJ',
    coordinates: [37.3382, -121.8863],
    reach: 1000000,
    country: 'US',
    bounds: [[37.1249, -122.0574], [37.4694, -121.5893]],
  },
  {
    id: 'US-ATL',
    name: 'Atlanta',
    type: 'city',
    code: 'ATL',
    coordinates: [33.749, -84.388],
    reach: 500000,
    country: 'US',
    bounds: [[33.6479, -84.5519], [33.8869, -84.2897]],
  },
  {
    id: 'US-MIA',
    name: 'Miami',
    type: 'city',
    code: 'MIA',
    coordinates: [25.7617, -80.1918],
    reach: 470000,
    country: 'US',
    bounds: [[25.7089, -80.3194], [25.8554, -80.1335]],
  },
  {
    id: 'US-SEA',
    name: 'Seattle',
    type: 'city',
    code: 'SEA',
    coordinates: [47.6062, -122.3321],
    reach: 750000,
    country: 'US',
    bounds: [[47.4811, -122.4598], [47.7341, -122.2244]],
  },
  {
    id: 'US-BOS',
    name: 'Boston',
    type: 'city',
    code: 'BOS',
    coordinates: [42.3601, -71.0589],
    reach: 690000,
    country: 'US',
    bounds: [[42.2279, -71.1912], [42.3969, -70.9231]],
  },
  {
    id: 'US-SF',
    name: 'San Francisco',
    type: 'city',
    code: 'SF',
    coordinates: [37.7749, -122.4194],
    reach: 880000,
    country: 'US',
    bounds: [[37.7034, -122.5155], [37.8324, -122.3549]],
  },
];

export const WORLD_CITIES: Location[] = [
  {
    id: 'GB-LON',
    name: 'London',
    type: 'city',
    code: 'LON',
    coordinates: [51.5074, -0.1278],
    reach: 9000000,
    country: 'GB',
    bounds: [[51.2868, -0.5103], [51.6919, 0.3340]],
  },
  {
    id: 'FR-PAR',
    name: 'Paris',
    type: 'city',
    code: 'PAR',
    coordinates: [48.8566, 2.3522],
    reach: 2200000,
    country: 'FR',
    bounds: [[48.8156, 2.2242], [48.9022, 2.4699]],
  },
  {
    id: 'DE-BER',
    name: 'Berlin',
    type: 'city',
    code: 'BER',
    coordinates: [52.52, 13.405],
    reach: 3700000,
    country: 'DE',
    bounds: [[52.3382, 13.0883], [52.6755, 13.7612]],
  },
  {
    id: 'JP-TOK',
    name: 'Tokyo',
    type: 'city',
    code: 'TOK',
    coordinates: [35.6762, 139.6503],
    reach: 14000000,
    country: 'JP',
    bounds: [[35.5178, 139.5622], [35.8174, 139.9103]],
  },
  {
    id: 'AU-SYD',
    name: 'Sydney',
    type: 'city',
    code: 'SYD',
    coordinates: [-33.8688, 151.2093],
    reach: 5300000,
    country: 'AU',
    bounds: [[-34.1183, 150.5209], [-33.5781, 151.3430]],
  },
  {
    id: 'CA-TOR',
    name: 'Toronto',
    type: 'city',
    code: 'TOR',
    coordinates: [43.6532, -79.3832],
    reach: 2900000,
    country: 'CA',
    bounds: [[43.5810, -79.6391], [43.8554, -79.1168]],
  },
  {
    id: 'CA-VAN',
    name: 'Vancouver',
    type: 'city',
    code: 'VAN',
    coordinates: [49.2827, -123.1207],
    reach: 675000,
    country: 'CA',
    bounds: [[49.1986, -123.2241], [49.3158, -123.0234]],
  },
];

export const ALL_LOCATIONS = [...COUNTRIES, ...US_CITIES, ...WORLD_CITIES];

/**
 * Search locations by name
 */
export function searchLocations(query: string, limit = 10): Location[] {
  if (!query || query.length < 2) {
    return [];
  }

  const lowerQuery = query.toLowerCase();
  const results = ALL_LOCATIONS.filter((loc) =>
    loc.name.toLowerCase().includes(lowerQuery)
  );

  // Sort by relevance (exact match first, then starts with, then contains)
  results.sort((a, b) => {
    const aLower = a.name.toLowerCase();
    const bLower = b.name.toLowerCase();

    if (aLower === lowerQuery) return -1;
    if (bLower === lowerQuery) return 1;
    if (aLower.startsWith(lowerQuery)) return -1;
    if (bLower.startsWith(lowerQuery)) return 1;
    return 0;
  });

  return results.slice(0, limit);
}

/**
 * Get location by ID
 */
export function getLocationById(id: string): Location | undefined {
  return ALL_LOCATIONS.find((loc) => loc.id === id);
}

/**
 * Format reach number
 */
export function formatReach(reach: number): string {
  if (reach >= 1000000000) {
    return `${(reach / 1000000000).toFixed(1)}B`;
  }
  if (reach >= 1000000) {
    return `${(reach / 1000000).toFixed(1)}M`;
  }
  if (reach >= 1000) {
    return `${(reach / 1000).toFixed(0)}K`;
  }
  return reach.toString();
}
