/**
 * Email Notification Service
 * Specialized service for sending event and sponsorship-related emails
 */
import { notificationService } from './notificationService'
import { Event } from '@/features/events/types'
import { Ticket, Order } from '@/features/events/types/ticket'
import { Sponsorship } from '@/features/sponsorships/types'
import { Contract } from '@/features/sponsorships/types/contract'

export interface TicketConfirmationData {
  event: Event
  order: Order
  tickets: Ticket[]
  customerEmail: string
  customerName: string
}

export interface EventReminderData {
  event: Event
  attendeeEmail: string
  attendeeName: string
  ticketNumber: string
  daysUntilEvent: number
}

export interface SponsorshipStatusData {
  sponsorship: Sponsorship
  previousStatus: string
  newStatus: string
  sponsorEmail: string
  sponsorName: string
}

export interface ContractSignatureData {
  sponsorship: Sponsorship
  contract: Contract
  sponsorEmail: string
  sponsorName: string
  signatureUrl: string
}

/**
 * Email Notification Service Class
 * Handles all email notifications for events and sponsorships
 */
export class EmailNotificationService {
  /**
   * Send ticket purchase confirmation email
   */
  async sendTicketConfirmation(data: TicketConfirmationData): Promise<void> {
    const { event, order, tickets, customerEmail, customerName } = data

    const ticketDetails = tickets
      .map(
        (ticket, index) =>
          `Ticket ${index + 1}: ${ticket.attendeeFirstName} ${ticket.attendeeLastName} - ${ticket.ticketNumber}`
      )
      .join('\n')

    const emailBody = `
Dear ${customerName},

Thank you for purchasing tickets to ${event.customerName}!

Order Details:
- Order Number: ${order.id}
- Event: ${event.customerName}
- Date: ${new Date(event.startDate).toLocaleDateString()} at ${new Date(event.startDate).toLocaleTimeString()}
- Venue: ${event.venue.customerName}, ${event.venue.address}
- Total Tickets: ${tickets.length}
- Total Amount: $${order.total.toFixed(2)}

Your Tickets:
${ticketDetails}

Each ticket includes a unique QR code for check-in. Please present your QR code at the event entrance.

Event Details:
${event.description}

We look forward to seeing you at the event!

Best regards,
The Events Team
    `.trim()

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #075985; color: white; padding: 20px; text-align: center; }
    .content { background-color: #f9fafb; padding: 20px; }
    .ticket { background-color: white; border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 8px; }
    .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
    .button { background-color: #075985; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Ticket Confirmation</h1>
    </div>
    <div class="content">
      <h2>Thank you for your purchase!</h2>
      <p>Dear ${customerName},</p>
      <p>Your tickets for <strong>${event.customerName}</strong> have been confirmed.</p>
      
      <div class="ticket">
        <h3>Order Details</h3>
        <p><strong>Order Number:</strong> ${order.id}</p>
        <p><strong>Event:</strong> ${event.customerName}</p>
        <p><strong>Date:</strong> ${new Date(event.startDate).toLocaleDateString()} at ${new Date(event.startDate).toLocaleTimeString()}</p>
        <p><strong>Venue:</strong> ${event.venue.customerName}<br>${event.venue.address}</p>
        <p><strong>Total Tickets:</strong> ${tickets.length}</p>
        <p><strong>Total Amount:</strong> $${order.total.toFixed(2)}</p>
      </div>

      <h3>Your Tickets</h3>
      ${tickets.map((ticket, index) => `
        <div class="ticket">
          <p><strong>Ticket ${index + 1}</strong></p>
          <p>${ticket.attendeeFirstName} ${ticket.attendeeLastName}</p>
          <p>Ticket Number: ${ticket.ticketNumber}</p>
        </div>
      `).join('')}

      <p>Each ticket includes a unique QR code for check-in. Please present your QR code at the event entrance.</p>
      
      <a href="#" class="button">View Your Tickets</a>
    </div>
    <div class="footer">
      <p>This is an automated email. Please do not reply.</p>
    </div>
  </div>
</body>
</html>
    `.trim()

    await notificationService.sendEmail({
      to: customerEmail,
      subject: `Your tickets for ${event.customerName}`,
      body: emailBody,
      html: htmlBody,
    })

    console.log(`✅ Ticket confirmation email sent to ${customerEmail}`)
  }

  /**
   * Send event reminder email
   */
  async sendEventReminder(data: EventReminderData): Promise<void> {
    const { event, attendeeEmail, attendeeName, ticketNumber, daysUntilEvent } = data

    const reminderText =
      daysUntilEvent === 0
        ? 'today'
        : daysUntilEvent === 1
        ? 'tomorrow'
        : `in ${daysUntilEvent} days`

    const emailBody = `
Dear ${attendeeName},

This is a friendly reminder that ${event.customerName} is happening ${reminderText}!

Event Details:
- Event: ${event.customerName}
- Date: ${new Date(event.startDate).toLocaleDateString()} at ${new Date(event.startDate).toLocaleTimeString()}
- Venue: ${event.venue.customerName}
- Address: ${event.venue.address}, ${event.venue.city}, ${event.venue.state} ${event.venue.zipCode}
- Your Ticket: ${ticketNumber}

What to Bring:
- Your ticket QR code (digital or printed)
- Valid photo ID
- Any items mentioned in the event details

We look forward to seeing you at the event!

Best regards,
The Events Team
    `.trim()

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #075985; color: white; padding: 20px; text-align: center; }
    .content { background-color: #f9fafb; padding: 20px; }
    .event-info { background-color: white; border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 8px; }
    .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
    .highlight { background-color: #fef3c7; padding: 10px; border-left: 4px solid #f59e0b; margin: 15px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Event Reminder</h1>
    </div>
    <div class="content">
      <div class="highlight">
        <h2>${event.customerName} is ${reminderText}!</h2>
      </div>
      
      <p>Dear ${attendeeName},</p>
      <p>We're excited to see you soon!</p>
      
      <div class="event-info">
        <h3>Event Details</h3>
        <p><strong>Event:</strong> ${event.customerName}</p>
        <p><strong>Date:</strong> ${new Date(event.startDate).toLocaleDateString()} at ${new Date(event.startDate).toLocaleTimeString()}</p>
        <p><strong>Venue:</strong> ${event.venue.customerName}</p>
        <p><strong>Address:</strong> ${event.venue.address}, ${event.venue.city}, ${event.venue.state} ${event.venue.zipCode}</p>
        <p><strong>Your Ticket:</strong> ${ticketNumber}</p>
      </div>

      <h3>What to Bring</h3>
      <ul>
        <li>Your ticket QR code (digital or printed)</li>
        <li>Valid photo ID</li>
        <li>Any items mentioned in the event details</li>
      </ul>

      <p>See you soon!</p>
    </div>
    <div class="footer">
      <p>This is an automated reminder. Please do not reply.</p>
    </div>
  </div>
</body>
</html>
    `.trim()

    await notificationService.sendEmail({
      to: attendeeEmail,
      subject: `Reminder: ${event.customerName} is ${reminderText}!`,
      body: emailBody,
      html: htmlBody,
    })

    console.log(`✅ Event reminder email sent to ${attendeeEmail}`)
  }

  /**
   * Send sponsorship status update email
   */
  async sendSponsorshipStatusUpdate(data: SponsorshipStatusData): Promise<void> {
    const { sponsorship, previousStatus, newStatus, sponsorEmail, sponsorName } = data

    const statusMessages: Record<string, string> = {
      inquiry: 'We have received your sponsorship inquiry and will be in touch soon.',
      proposal_sent: 'We have sent you a sponsorship proposal for your review.',
      negotiating: 'We are currently working on finalizing the sponsorship terms.',
      contract_sent: 'Your sponsorship contract has been sent for your review and signature.',
      signed: 'Your sponsorship contract has been signed! Welcome aboard!',
      active: 'Your sponsorship is now active. Thank you for your support!',
      completed: 'Your sponsorship has been completed. Thank you for your partnership!',
      cancelled: 'Your sponsorship has been cancelled.',
    }

    const emailBody = `
Dear ${sponsorName},

Your sponsorship status has been updated.

Sponsorship Details:
- Company: ${sponsorship.sponsorCompanyName}
- Package: ${sponsorship.packageId}
- Previous Status: ${previousStatus}
- New Status: ${newStatus}
- Amount: $${sponsorship.agreedPrice.toFixed(2)}

${statusMessages[newStatus] || 'Your sponsorship status has been updated.'}

${newStatus === 'contract_sent' ? 'Please review and sign your contract at your earliest convenience.' : ''}
${newStatus === 'active' ? 'You can now access your sponsor portal to manage your benefits and track your sponsorship.' : ''}

If you have any questions, please don't hesitate to contact us.

Best regards,
The Sponsorship Team
    `.trim()

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #075985; color: white; padding: 20px; text-align: center; }
    .content { background-color: #f9fafb; padding: 20px; }
    .status-box { background-color: white; border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 8px; }
    .status-badge { display: inline-block; padding: 6px 12px; border-radius: 4px; font-weight: bold; margin: 5px 0; }
    .status-active { background-color: #d1fae5; color: #065f46; }
    .status-signed { background-color: #dbeafe; color: #1e40af; }
    .status-pending { background-color: #fef3c7; color: #92400e; }
    .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
    .button { background-color: #075985; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Sponsorship Status Update</h1>
    </div>
    <div class="content">
      <p>Dear ${sponsorName},</p>
      <p>Your sponsorship status has been updated.</p>
      
      <div class="status-box">
        <h3>Sponsorship Details</h3>
        <p><strong>Company:</strong> ${sponsorship.sponsorCompanyName}</p>
        <p><strong>Package:</strong> ${sponsorship.packageId}</p>
        <p><strong>Previous Status:</strong> <span class="status-badge status-pending">${previousStatus}</span></p>
        <p><strong>New Status:</strong> <span class="status-badge ${newStatus === 'active' ? 'status-active' : newStatus === 'signed' ? 'status-signed' : 'status-pending'}">${newStatus}</span></p>
        <p><strong>Amount:</strong> $${sponsorship.agreedPrice.toFixed(2)}</p>
      </div>

      <p>${statusMessages[newStatus] || 'Your sponsorship status has been updated.'}</p>

      ${newStatus === 'contract_sent' ? '<a href="#" class="button">Review Contract</a>' : ''}
      ${newStatus === 'active' ? '<a href="#" class="button">Access Sponsor Portal</a>' : ''}

      <p>If you have any questions, please don't hesitate to contact us.</p>
    </div>
    <div class="footer">
      <p>This is an automated email. Please do not reply.</p>
    </div>
  </div>
</body>
</html>
    `.trim()

    await notificationService.sendEmail({
      to: sponsorEmail,
      subject: `Sponsorship Status Update: ${newStatus}`,
      body: emailBody,
      html: htmlBody,
    })

    console.log(`✅ Sponsorship status update email sent to ${sponsorEmail}`)
  }

  /**
   * Send contract signature request email
   */
  async sendContractSignatureRequest(data: ContractSignatureData): Promise<void> {
    const { sponsorship, contract, sponsorEmail, sponsorName, signatureUrl } = data

    const emailBody = `
Dear ${sponsorName},

Your sponsorship contract is ready for your review and signature.

Sponsorship Details:
- Company: ${sponsorship.sponsorCompanyName}
- Package: ${sponsorship.packageId}
- Amount: $${sponsorship.agreedPrice.toFixed(2)}
- Payment Terms: ${sponsorship.paymentTerms}

Contract Details:
- Contract Number: ${contract.contractNumber}
- Version: ${contract.version}

Please review the contract carefully and sign it at your earliest convenience. Once signed, your sponsorship will be activated and you'll gain access to all the benefits included in your package.

To review and sign your contract, please visit:
${signatureUrl}

If you have any questions or concerns about the contract terms, please contact us before signing.

Best regards,
The Sponsorship Team
    `.trim()

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #075985; color: white; padding: 20px; text-align: center; }
    .content { background-color: #f9fafb; padding: 20px; }
    .contract-box { background-color: white; border: 1px solid #e5e7eb; padding: 15px; margin: 10px 0; border-radius: 8px; }
    .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
    .button { background-color: #075985; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 10px 0; }
    .warning { background-color: #fef3c7; padding: 10px; border-left: 4px solid #f59e0b; margin: 15px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Contract Ready for Signature</h1>
    </div>
    <div class="content">
      <p>Dear ${sponsorName},</p>
      <p>Your sponsorship contract is ready for your review and signature.</p>
      
      <div class="contract-box">
        <h3>Sponsorship Details</h3>
        <p><strong>Company:</strong> ${sponsorship.sponsorCompanyName}</p>
        <p><strong>Package:</strong> ${sponsorship.packageId}</p>
        <p><strong>Amount:</strong> $${sponsorship.agreedPrice.toFixed(2)}</p>
        <p><strong>Payment Terms:</strong> ${sponsorship.paymentTerms}</p>
      </div>

      <div class="contract-box">
        <h3>Contract Details</h3>
        <p><strong>Contract Number:</strong> ${contract.contractNumber}</p>
        <p><strong>Version:</strong> ${contract.version}</p>
        <p><strong>Status:</strong> Awaiting Signature</p>
      </div>

      <p>Please review the contract carefully. Once signed, your sponsorship will be activated and you'll gain access to all the benefits included in your package.</p>

      <a href="${signatureUrl}" class="button">Review and Sign Contract</a>

      <div class="warning">
        <p><strong>Important:</strong> If you have any questions or concerns about the contract terms, please contact us before signing.</p>
      </div>
    </div>
    <div class="footer">
      <p>This is an automated email. Please do not reply.</p>
    </div>
  </div>
</body>
</html>
    `.trim()

    await notificationService.sendEmail({
      to: sponsorEmail,
      subject: `Contract Ready for Signature - ${sponsorship.sponsorCompanyName}`,
      body: emailBody,
      html: htmlBody,
    })

    console.log(`✅ Contract signature request email sent to ${sponsorEmail}`)
  }

  /**
   * Send bulk event reminders to all attendees
   */
  async sendBulkEventReminders(
    event: Event,
    attendees: Array<{ email: string; name: string; ticketNumber: string }>,
    daysUntilEvent: number
  ): Promise<void> {
    const reminderPromises = attendees.map(attendee =>
      this.sendEventReminder({
        event,
        attendeeEmail: attendee.email,
        attendeeName: attendee.customerName,
        ticketNumber: attendee.ticketNumber,
        daysUntilEvent,
      })
    )

    await Promise.all(reminderPromises)
    console.log(`✅ Sent ${attendees.length} event reminder emails`)
  }

  /**
   * Send event cancellation notification
   */
  async sendEventCancellation(
    event: Event,
    attendeeEmail: string,
    attendeeName: string,
    refundAmount: number
  ): Promise<void> {
    const emailBody = `
Dear ${attendeeName},

We regret to inform you that ${event.customerName} has been cancelled.

Event Details:
- Event: ${event.customerName}
- Originally Scheduled: ${new Date(event.startDate).toLocaleDateString()}
- Venue: ${event.venue.customerName}

Refund Information:
- Refund Amount: $${refundAmount.toFixed(2)}
- Processing Time: 5-7 business days

Your refund will be processed automatically to your original payment method. You will receive a separate confirmation email once the refund has been processed.

We sincerely apologize for any inconvenience this may cause. We hope to see you at future events.

Best regards,
The Events Team
    `.trim()

    await notificationService.sendEmail({
      to: attendeeEmail,
      subject: `Event Cancelled: ${event.customerName}`,
      body: emailBody,
    })

    console.log(`✅ Event cancellation email sent to ${attendeeEmail}`)
  }

  /**
   * Send payment reminder for sponsorship
   */
  async sendPaymentReminder(
    sponsorship: Sponsorship,
    paymentAmount: number,
    dueDate: Date,
    sponsorEmail: string
  ): Promise<void> {
    const daysUntilDue = Math.ceil(
      (dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    )

    const emailBody = `
Dear ${sponsorship.sponsorContactName},

This is a reminder that a payment for your sponsorship is due soon.

Payment Details:
- Company: ${sponsorship.sponsorCompanyName}
- Amount Due: $${paymentAmount.toFixed(2)}
- Due Date: ${dueDate.toLocaleDateString()}
- Days Until Due: ${daysUntilDue}

Please ensure payment is made by the due date to maintain your sponsorship benefits.

If you have already made this payment, please disregard this reminder.

Best regards,
The Sponsorship Team
    `.trim()

    await notificationService.sendEmail({
      to: sponsorEmail,
      subject: `Payment Reminder: $${paymentAmount.toFixed(2)} due ${dueDate.toLocaleDateString()}`,
      body: emailBody,
    })

    console.log(`✅ Payment reminder email sent to ${sponsorEmail}`)
  }
}

// Export singleton instance
export const emailNotificationService = new EmailNotificationService()
