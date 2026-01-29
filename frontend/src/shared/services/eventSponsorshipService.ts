/**
 * Event-Sponsorship Integration Service
 * Handles linking sponsorships to events and retrieving sponsor data
 */

interface EventSponsor {
  id: string
  companyName: string
  logo?: string
  website?: string
  tier: 'platinum' | 'gold' | 'silver' | 'bronze' | 'custom'
  packageName: string
  agreedPrice: number
}

/**
 * Get sponsors for a specific event
 */
export async function getEventSponsors(eventId: string): Promise<EventSponsor[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200))

  // Import sponsorship service
  const { mockSponsorshipService } = await import('@/features/sponsorships/services/mockSponsorshipService')
  
  try {
    // Get all sponsorships
    const sponsorships = await mockSponsorshipService.getSponsorships()
    
    // Filter sponsorships linked to this event
    const eventSponsorships = sponsorships.filter(s => 
      s.eventIds && s.eventIds.includes(eventId)
    )
    
    // Get package details for each sponsorship
    const sponsors: EventSponsor[] = []
    for (const sponsorship of eventSponsorships) {
      try {
        const pkg = await mockSponsorshipService.getPackageById(sponsorship.packageId)
        if (pkg) {
          sponsors.push({
            id: sponsorship.id,
            companyName: sponsorship.sponsorCompanyName,
            logo: sponsorship.sponsorLogo,
            website: sponsorship.sponsorWebsite,
            tier: pkg.tier,
            packageName: pkg.customerName,
            agreedPrice: sponsorship.agreedPrice
          })
        }
      } catch (err) {
        console.error(`Failed to get package for sponsorship ${sponsorship.id}:`, err)
      }
    }
    
    // Sort by tier and price
    const tierOrder = { platinum: 0, gold: 1, silver: 2, bronze: 3, custom: 4 }
    sponsors.sort((a, b) => {
      const tierDiff = tierOrder[a.tier] - tierOrder[b.tier]
      if (tierDiff !== 0) return tierDiff
      return b.agreedPrice - a.agreedPrice
    })
    
    return sponsors
  } catch (err) {
    console.error('Failed to get event sponsors:', err)
    return []
  }
}

/**
 * Get events for a specific sponsor
 */
export async function getSponsorEvents(sponsorshipId: string): Promise<string[]> {
  await new Promise(resolve => setTimeout(resolve, 150))
  
  const { mockSponsorshipService } = await import('@/features/sponsorships/services/mockSponsorshipService')
  
  try {
    const sponsorship = await mockSponsorshipService.getSponsorshipById(sponsorshipId)
    return sponsorship?.eventIds || []
  } catch (err) {
    console.error('Failed to get sponsor events:', err)
    return []
  }
}

/**
 * Link a sponsorship to an event
 */
export async function linkSponsorshipToEvent(
  sponsorshipId: string,
  eventId: string
): Promise<{ success: boolean; errors?: string[] }> {
  await new Promise(resolve => setTimeout(resolve, 200))
  
  const { mockSponsorshipService } = await import('@/features/sponsorships/services/mockSponsorshipService')
  
  try {
    const sponsorship = await mockSponsorshipService.getSponsorshipById(sponsorshipId)
    if (!sponsorship) {
      return { success: false, errors: ['Sponsorship not found'] }
    }
    
    // Add event ID if not already linked
    const eventIds = sponsorship.eventIds || []
    if (!eventIds.includes(eventId)) {
      eventIds.push(eventId)
      await mockSponsorshipService.updateSponsorship(sponsorshipId, { eventIds })
    }
    
    return { success: true }
  } catch (err) {
    console.error('Failed to link sponsorship to event:', err)
    return { success: false, errors: ['Failed to link sponsorship'] }
  }
}

/**
 * Unlink a sponsorship from an event
 */
export async function unlinkSponsorshipFromEvent(
  sponsorshipId: string,
  eventId: string
): Promise<{ success: boolean; errors?: string[] }> {
  await new Promise(resolve => setTimeout(resolve, 200))
  
  const { mockSponsorshipService } = await import('@/features/sponsorships/services/mockSponsorshipService')
  
  try {
    const sponsorship = await mockSponsorshipService.getSponsorshipById(sponsorshipId)
    if (!sponsorship) {
      return { success: false, errors: ['Sponsorship not found'] }
    }
    
    // Remove event ID
    const eventIds = (sponsorship.eventIds || []).filter(id => id !== eventId)
    await mockSponsorshipService.updateSponsorship(sponsorshipId, { eventIds })
    
    return { success: true }
  } catch (err) {
    console.error('Failed to unlink sponsorship from event:', err)
    return { success: false, errors: ['Failed to unlink sponsorship'] }
  }
}

/**
 * Get combined analytics for events and sponsorships
 */
export async function getCombinedAnalytics(_dateRange?: { start: Date; end: Date }) {
  await new Promise(resolve => setTimeout(resolve, 300))
  
  // This would combine data from both modules
  // For now, return mock combined data
  return {
    totalRevenue: 0,
    eventsRevenue: 0,
    sponsorshipsRevenue: 0,
    totalEvents: 0,
    totalSponsorships: 0,
    averageEventRevenue: 0,
    averageSponsorshipValue: 0
  }
}
