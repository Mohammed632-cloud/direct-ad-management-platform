/**
 * GraphQL Type Definitions for Direct Ad Management
 * Feature: direct-ad-management
 */

export const directAdTypeDefs = `#graphql
  # Scalars
  scalar JSON

  # Enums
  enum DirectAdRole {
    ADMIN
    OPS
    VIEWER
  }

  enum AdvertiserStatus {
    ACTIVE
    ARCHIVED
  }

  enum ZoneStyle {
    STANDARD
    STICKY
    INTERSTITIAL
    NATIVE
  }

  enum CapType {
    IMPRESSIONS
    CLICKS
    UNLIMITED
  }

  enum DirectCampaignStatus {
    DRAFT
    ACTIVE
    PAUSED
    COMPLETED
  }

  enum CreativeType {
    IMAGE
    VIDEO
    HTML
    SCRIPT
  }

  enum CreativeStatus {
    ACTIVE
    PAUSED
    ARCHIVED
  }

  enum DeliveryType {
    EVEN
    WEIGHTED
  }

  enum AuditAction {
    CREATE
    UPDATE
    DELETE
    ARCHIVE
  }

  enum ValetTaskType {
    SETUP_CAMPAIGN
    UPLOAD_CREATIVE
    FIX_DELIVERY
    GENERAL
  }

  enum ValetPriority {
    LOW
    MEDIUM
    HIGH
    URGENT
  }

  enum ValetStatus {
    PENDING
    IN_PROGRESS
    COMPLETED
    CANCELLED
  }

  # Types
  type Network {
    id: ID!
    name: String!
    domain: String!
    advertisers: [DirectAdvertiser!]!
    zones: [Zone!]!
    campaigns: [DirectCampaign!]!
    createdAt: String!
    updatedAt: String!
  }

  type DirectAdUser {
    id: ID!
    networkId: String!
    network: Network!
    email: String!
    name: String!
    role: DirectAdRole!
    createdAt: String!
    updatedAt: String!
  }

  type DirectAdvertiser {
    id: ID!
    networkId: String!
    network: Network!
    name: String!
    logoUrl: String
    status: AdvertiserStatus!
    createdBy: String!
    campaigns: [DirectCampaign!]!
    performanceSummary: AdvertiserPerformanceSummary
    createdAt: String!
    updatedAt: String!
  }

  type AdvertiserPerformanceSummary {
    totalCampaigns: Int!
    totalCreatives: Int!
    totalImpressions: Int!
    totalClicks: Int!
    ctr: Float!
  }

  type Zone {
    id: ID!
    networkId: String!
    network: Network!
    name: String!
    dimensions: String!
    width: Int
    height: Int
    placementMetadata: JSON
    style: ZoneStyle!
    advertisementCount: Int!
    allowDuplicateAds: Boolean!
    concurrentCampaigns: Int
    advertisementLabel: String
    archived: Boolean!
    rssShuffleEnabled: Boolean!
    customCss: String
    alias: String
    zoneBookings: [ZoneBooking!]!
    metrics: [DirectMetric!]!
    performanceSummary: ZonePerformanceSummary
    createdAt: String!
    updatedAt: String!
  }

  type ZonePerformanceSummary {
    totalImpressions: Int!
    totalClicks: Int!
    ctr: Float!
    activeCampaigns: Int!
  }

  type AvailabilityResult {
    zoneId: String!
    zoneName: String!
    totalCapacity: Int!
    bookedPercentage: Float!
    availablePercentage: Float!
    overlappingCampaigns: [OverlappingCampaign!]!
    isOverbooked: Boolean!
  }

  type OverlappingCampaign {
    campaignId: String!
    campaignName: String!
    allocationPercentage: Int!
    startDate: String!
    endDate: String!
  }

  type DirectCampaign {
    id: ID!
    networkId: String!
    network: Network!
    advertiserId: String!
    advertiser: DirectAdvertiser!
    name: String!
    startDate: String!
    endDate: String!
    startTime: String
    endTime: String
    capType: CapType!
    capValue: Int
    weight: Int!
    status: DirectCampaignStatus!
    targeting: CampaignTargeting
    zoneBookings: [ZoneBooking!]!
    creatives: [AdCreative!]!
    metrics: [DirectMetric!]!
    deliveryProgress: Float
    createdAt: String!
    updatedAt: String!
  }

  type CampaignDetail {
    campaign: DirectCampaign!
    zoneBookings: [ZoneBooking!]!
    creatives: [AdCreative!]!
    deliveryMetrics: DeliveryMetrics!
  }

  type DeliveryMetrics {
    totalImpressions: Int!
    totalClicks: Int!
    ctr: Float!
    deliveryProgress: Float
  }

  # Targeting Types
  type CampaignTargeting {
    geo: GeoTargeting
    device: DeviceTargeting
    schedule: ScheduleTargeting
    keywords: KeywordTargeting
  }

  type GeoTargeting {
    include: [GeoTarget!]
    exclude: [GeoTarget!]
  }

  type GeoTarget {
    type: GeoTargetType!
    value: String!
    radius: Int
    name: String
    coordinates: [Float!]
  }

  enum GeoTargetType {
    COUNTRY
    REGION
    CITY
    ZIP_CODE
  }

  type DeviceTargeting {
    types: [DeviceType!]!
  }

  enum DeviceType {
    DESKTOP
    MOBILE
    TABLET
  }

  type ScheduleTargeting {
    daysOfWeek: [Int!]
  }

  type KeywordTargeting {
    include: [String!]
    exclude: [String!]
    exclusive: Boolean
  }

  type AdCreative {
    id: ID!
    campaignId: String!
    campaign: DirectCampaign!
    type: CreativeType!
    dimensions: String!
    clickUrl: String
    assetUrl: String
    htmlBlob: String
    scriptContent: String
    videoUrl: String
    posterUrl: String
    duration: Int
    autoplay: Boolean
    muted: Boolean
    controls: Boolean
    status: CreativeStatus!
    createdAt: String!
    updatedAt: String!
  }

  type ZoneBooking {
    id: ID!
    campaignId: String!
    campaign: DirectCampaign!
    zoneId: String!
    zone: Zone!
    allocationPercentage: Int!
    deliveryType: DeliveryType!
    createdAt: String!
  }

  type DirectMetric {
    id: ID!
    date: String!
    campaignId: String
    campaign: DirectCampaign
    zoneId: String
    zone: Zone
    impressions: Int!
    clicks: Int!
    ctr: Float!
    createdAt: String!
  }

  type DirectAuditLog {
    id: ID!
    userId: String!
    entityType: String!
    entityId: String!
    action: AuditAction!
    changes: JSON
    createdAt: String!
  }

  type ValetRequest {
    id: ID!
    networkId: String!
    network: Network!
    userId: String!
    taskType: ValetTaskType!
    priority: ValetPriority!
    description: String!
    status: ValetStatus!
    assignedTo: String
    completedAt: String
    createdAt: String!
    updatedAt: String!
  }

  # Input Types
  input CreateNetworkInput {
    name: String!
    domain: String!
  }

  input CreateDirectAdvertiserInput {
    networkId: String!
    name: String!
    logoUrl: String
    status: AdvertiserStatus
    createdBy: String!
  }

  input UpdateDirectAdvertiserInput {
    name: String
    logoUrl: String
    status: AdvertiserStatus
  }

  input CreateZoneInput {
    networkId: String!
    name: String!
    dimensions: String!
    width: Int
    height: Int
    placementMetadata: JSON
    style: ZoneStyle!
    advertisementCount: Int
    allowDuplicateAds: Boolean
    concurrentCampaigns: Int
    advertisementLabel: String
    archived: Boolean
    rssShuffleEnabled: Boolean
    customCss: String
    alias: String
  }

  input UpdateZoneInput {
    name: String
    dimensions: String
    width: Int
    height: Int
    placementMetadata: JSON
    style: ZoneStyle
    advertisementCount: Int
    allowDuplicateAds: Boolean
    concurrentCampaigns: Int
    advertisementLabel: String
    archived: Boolean
    rssShuffleEnabled: Boolean
    customCss: String
    alias: String
  }

  input CreateDirectCampaignInput {
    networkId: String!
    advertiserId: String!
    name: String!
    startDate: String!
    endDate: String!
    startTime: String
    endTime: String
    capType: CapType!
    capValue: Int
    weight: Int!
    status: DirectCampaignStatus
    targeting: CampaignTargetingInput
  }

  input UpdateDirectCampaignInput {
    name: String
    startDate: String
    endDate: String
    startTime: String
    endTime: String
    capType: CapType
    capValue: Int
    weight: Int
    status: DirectCampaignStatus
    targeting: CampaignTargetingInput
  }

  # Targeting Input Types
  input CampaignTargetingInput {
    geo: GeoTargetingInput
    device: DeviceTargetingInput
    schedule: ScheduleTargetingInput
    keywords: KeywordTargetingInput
  }

  input GeoTargetingInput {
    include: [GeoTargetInput!]
    exclude: [GeoTargetInput!]
  }

  input GeoTargetInput {
    type: GeoTargetType!
    value: String!
    radius: Int
    name: String
    coordinates: [Float!]
  }

  input DeviceTargetingInput {
    types: [DeviceType!]!
  }

  input ScheduleTargetingInput {
    daysOfWeek: [Int!]
  }

  input KeywordTargetingInput {
    include: [String!]
    exclude: [String!]
    exclusive: Boolean
  }

  input CreateAdCreativeInput {
    campaignId: String!
    type: CreativeType!
    dimensions: String!
    clickUrl: String
    assetUrl: String
    htmlBlob: String
    scriptContent: String
    videoUrl: String
    posterUrl: String
    duration: Int
    autoplay: Boolean
    muted: Boolean
    controls: Boolean
    status: CreativeStatus
  }

  input UpdateAdCreativeInput {
    type: CreativeType
    dimensions: String
    clickUrl: String
    assetUrl: String
    htmlBlob: String
    scriptContent: String
    videoUrl: String
    posterUrl: String
    duration: Int
    autoplay: Boolean
    muted: Boolean
    controls: Boolean
    status: CreativeStatus
  }

  input CreateZoneBookingInput {
    campaignId: String!
    zoneId: String!
    allocationPercentage: Int!
    deliveryType: DeliveryType!
  }

  input UpdateZoneBookingInput {
    allocationPercentage: Int
    deliveryType: DeliveryType
  }

  input CreateValetRequestInput {
    networkId: String!
    userId: String!
    taskType: ValetTaskType!
    priority: ValetPriority!
    description: String!
  }

  input UpdateValetRequestInput {
    priority: ValetPriority
    description: String
    status: ValetStatus
    assignedTo: String
  }

  # Queries
  type Query {
    # Network
    network(id: ID!): Network
    networks: [Network!]!

    # Advertisers
    directAdvertiser(id: ID!): DirectAdvertiser
    directAdvertisers(networkId: String!, status: AdvertiserStatus, search: String): [DirectAdvertiser!]!

    # Zones
    zone(id: ID!): Zone
    zones(networkId: String!, style: ZoneStyle, search: String): [Zone!]!
    zoneAvailability(zoneId: String!, startDate: String!, endDate: String!): AvailabilityResult!

    # Campaigns
    directCampaign(id: ID!): CampaignDetail
    directCampaigns(
      networkId: String
      advertiserId: String
      status: DirectCampaignStatus
      search: String
      startDateFrom: String
      startDateTo: String
      endDateFrom: String
      endDateTo: String
    ): [DirectCampaign!]!
    campaignFeed(networkId: String!, tab: String!): [DirectCampaign!]!

    # Creatives
    adCreative(id: ID!): AdCreative
    adCreatives(campaignId: String!): [AdCreative!]!

    # Zone Bookings
    zoneBooking(id: ID!): ZoneBooking
    zoneBookings(campaignId: String): [ZoneBooking!]!
    zoneBookingsByZone(zoneId: String!): [ZoneBooking!]!

    # Metrics
    directMetrics(campaignId: String, zoneId: String, startDate: String, endDate: String): [DirectMetric!]!

    # Valet
    valetRequest(id: ID!): ValetRequest
    valetRequests(networkId: String!, status: ValetStatus): [ValetRequest!]!
  }

  # Mutations
  type Mutation {
    # Network
    createNetwork(input: CreateNetworkInput!): Network!

    # Advertisers
    createDirectAdvertiser(input: CreateDirectAdvertiserInput!): DirectAdvertiser!
    updateDirectAdvertiser(id: ID!, input: UpdateDirectAdvertiserInput!): DirectAdvertiser!
    deleteDirectAdvertiser(id: ID!): Boolean!

    # Zones
    createZone(input: CreateZoneInput!): Zone!
    updateZone(id: ID!, input: UpdateZoneInput!): Zone!
    deleteZone(id: ID!): Boolean!

    # Campaigns
    createDirectCampaign(input: CreateDirectCampaignInput!): DirectCampaign!
    updateDirectCampaign(id: ID!, input: UpdateDirectCampaignInput!): DirectCampaign!
    assignZonesToCampaign(campaignId: ID!, zoneBookings: [CreateZoneBookingInput!]!): DirectCampaign!
    updateDirectCampaignStatus(id: ID!, status: DirectCampaignStatus!): DirectCampaign!
    deleteDirectCampaign(id: ID!): Boolean!

    # Creatives
    createAdCreative(input: CreateAdCreativeInput!): AdCreative!
    updateAdCreative(id: ID!, input: UpdateAdCreativeInput!): AdCreative!
    deleteAdCreative(id: ID!): Boolean!

    # Zone Bookings
    createZoneBooking(input: CreateZoneBookingInput!): ZoneBooking!
    updateZoneBooking(id: ID!, input: UpdateZoneBookingInput!): ZoneBooking!
    deleteZoneBooking(id: ID!): Boolean!

    # Valet
    createValetRequest(input: CreateValetRequestInput!): ValetRequest!
    updateValetRequest(id: ID!, input: UpdateValetRequestInput!): ValetRequest!
    deleteValetRequest(id: ID!): Boolean!
  }
`;
