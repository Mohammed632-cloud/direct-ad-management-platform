/**
 * Shared Services Index
 * 
 * Central export point for all shared services used across the application.
 */

// Branding service
export { brandingService } from './brandingService'

// Analytics service
export { analyticsService } from './analyticsService'

// Notification services
export { emailNotificationService } from './emailNotificationService'
export { emailSchedulerService } from './emailSchedulerService'
export { notificationService } from './notificationService'

// Payment service
export { paymentService } from './paymentService'

// QR Code service
export { qrCodeService } from './qrCodeService'

// Ticket services
export { ticketEmailService } from './ticketEmailService'
export { ticketPrintService } from './ticketPrintService'


// Events and Sponsorships services
export * from './eventsSponsorship'

// Export service
export * from './exportService'

