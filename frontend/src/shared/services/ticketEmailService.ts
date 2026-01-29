/**
 * Ticket Email Service
 * Handles sending ticket confirmation emails with QR codes
 */

import { notificationService } from './notificationService'

export interface TicketEmailData {
  orderId: string
  customerEmail: string
  customerName: string
  eventName: string
  eventDate: string
  eventLocation: string
  tickets: Array<{
    ticketNumber: string
    ticketType: string
    attendeeName: string
    qrCodeDataURL: string
  }>
  orderTotal: string
}

export interface TicketEmailServiceInterface {
  /**
   * Send ticket confirmation email
   */
  sendConfirmationEmail(data: TicketEmailData): Promise<{ success: boolean; error?: string }>

  /**
   * Resend ticket confirmation email
   */
  resendConfirmationEmail(orderId: string, email: string): Promise<{ success: boolean; error?: string }>
}

/**
 * Mock Ticket Email Service Implementation
 * Simulates email sending for development and testing
 */
export class MockTicketEmailService implements TicketEmailServiceInterface {
  private sentEmails: Map<string, TicketEmailData> = new Map()

  async sendConfirmationEmail(data: TicketEmailData): Promise<{ success: boolean; error?: string }> {
    try {
      // Simulate email sending delay
      await new Promise(resolve => setTimeout(resolve, 500))

      // Store the email data
      this.sentEmails.set(data.gsContractsID, data)

      // Use notification service to send email
      await notificationService.sendEmail({
        to: data.customerEmail,
        subject: `Your Tickets for ${data.eventName}`,
        body: this.generateEmailBody(data),
        html: this.generateEmailHTML(data),
      })

      console.log('✅ Ticket confirmation email sent:', {
        orderId: data.gsContractsID,
        to: data.customerEmail,
        ticketCount: data.tickets.length,
      })

      return { success: true }
    } catch (error) {
      console.error('❌ Failed to send ticket confirmation email:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send email',
      }
    }
  }

  async resendConfirmationEmail(orderId: string, email: string): Promise<{ success: boolean; error?: string }> {
    const emailData = this.sentEmails.get(orderId)
    
    if (!emailData) {
      return {
        success: false,
        error: 'Order not found',
      }
    }

    // Update email address if different
    const updatedData = {
      ...emailData,
      customerEmail: email,
    }

    return this.sendConfirmationEmail(updatedData)
  }

  private generateEmailBody(data: TicketEmailData): string {
    return `
Dear ${data.customerName},

Thank you for your purchase! Your tickets for ${data.eventName} are confirmed.

Order Details:
- Order Number: ${data.gsContractsID}
- Event: ${data.eventName}
- Date: ${data.eventDate}
- Location: ${data.eventLocation}
- Total Tickets: ${data.tickets.length}
- Total Paid: ${data.orderTotal}

Your Tickets:
${data.tickets.map((ticket, index) => `
${index + 1}. ${ticket.ticketType}
   Ticket Number: ${ticket.ticketNumber}
   Attendee: ${ticket.attendeeName}
`).join('\n')}

Important Information:
- Please present your QR code at the event entrance for check-in
- Each ticket can only be used once
- Tickets are non-transferable unless specified otherwise

If you have any questions, please contact event support.

See you at the event!

Best regards,
Event Management Team
    `.trim()
  }

  private generateEmailHTML(data: TicketEmailData): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Event Tickets</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f9fafb;
    }
    .container {
      background-color: white;
      border-radius: 8px;
      padding: 32px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    .header {
      text-align: center;
      margin-bottom: 32px;
      padding-bottom: 24px;
      border-bottom: 2px solid #075985;
    }
    .header h1 {
      color: #075985;
      margin: 0 0 8px 0;
      font-size: 28px;
    }
    .header p {
      color: #6b7280;
      margin: 0;
      font-size: 16px;
    }
    .order-info {
      background-color: #f0f9ff;
      border-left: 4px solid #075985;
      padding: 16px;
      margin-bottom: 24px;
      border-radius: 4px;
    }
    .order-info h2 {
      color: #075985;
      margin: 0 0 12px 0;
      font-size: 18px;
    }
    .order-info p {
      margin: 4px 0;
      font-size: 14px;
    }
    .order-info strong {
      color: #1f2937;
    }
    .ticket {
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      padding: 20px;
      margin-bottom: 16px;
      background-color: #ffffff;
    }
    .ticket-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid #e5e7eb;
    }
    .ticket-number {
      font-size: 18px;
      font-weight: 600;
      color: #075985;
    }
    .ticket-type {
      background-color: #dbeafe;
      color: #075985;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }
    .ticket-details {
      margin-bottom: 16px;
    }
    .ticket-details p {
      margin: 6px 0;
      font-size: 14px;
      color: #4b5563;
    }
    .qr-code {
      text-align: center;
      padding: 16px;
      background-color: #f9fafb;
      border-radius: 8px;
    }
    .qr-code img {
      max-width: 200px;
      height: auto;
      border: 2px solid #e5e7eb;
      border-radius: 4px;
      padding: 8px;
      background-color: white;
    }
    .qr-code p {
      margin: 8px 0 0 0;
      font-size: 12px;
      color: #6b7280;
    }
    .important-info {
      background-color: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 16px;
      margin: 24px 0;
      border-radius: 4px;
    }
    .important-info h3 {
      color: #92400e;
      margin: 0 0 8px 0;
      font-size: 16px;
    }
    .important-info ul {
      margin: 0;
      padding-left: 20px;
    }
    .important-info li {
      color: #78350f;
      font-size: 14px;
      margin: 4px 0;
    }
    .footer {
      text-align: center;
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid #e5e7eb;
      color: #6b7280;
      font-size: 14px;
    }
    .button {
      display: inline-block;
      background-color: #075985;
      color: white;
      padding: 12px 24px;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 500;
      margin: 16px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎉 Your Tickets Are Ready!</h1>
      <p>Thank you for your purchase, ${data.customerName}</p>
    </div>

    <div class="order-info">
      <h2>Order Details</h2>
      <p><strong>Order Number:</strong> ${data.gsContractsID}</p>
      <p><strong>Event:</strong> ${data.eventName}</p>
      <p><strong>Date:</strong> ${data.eventDate}</p>
      <p><strong>Location:</strong> ${data.eventLocation}</p>
      <p><strong>Total Tickets:</strong> ${data.tickets.length}</p>
      <p><strong>Total Paid:</strong> ${data.orderTotal}</p>
    </div>

    <h2 style="color: #075985; margin-bottom: 16px;">Your Tickets</h2>

    ${data.tickets.map((ticket, index) => `
      <div class="ticket">
        <div class="ticket-header">
          <span class="ticket-number">Ticket #${index + 1}</span>
          <span class="ticket-type">${ticket.ticketType}</span>
        </div>
        <div class="ticket-details">
          <p><strong>Ticket Number:</strong> <code>${ticket.ticketNumber}</code></p>
          <p><strong>Attendee:</strong> ${ticket.attendeeName}</p>
        </div>
        <div class="qr-code">
          <img src="${ticket.qrCodeDataURL}" alt="QR Code for ${ticket.ticketNumber}" />
          <p>Present this QR code at the event entrance</p>
        </div>
      </div>
    `).join('')}

    <div class="important-info">
      <h3>⚠️ Important Information</h3>
      <ul>
        <li>Please present your QR code at the event entrance for check-in</li>
        <li>Each ticket can only be used once</li>
        <li>Tickets are non-transferable unless specified otherwise</li>
        <li>Arrive early to avoid queues at the entrance</li>
      </ul>
    </div>

    <div class="footer">
      <p>If you have any questions, please contact event support.</p>
      <p>See you at the event!</p>
      <p style="margin-top: 16px;">
        <strong>Event Management Team</strong>
      </p>
    </div>
  </div>
</body>
</html>
    `.trim()
  }

  // Helper methods for testing
  getSentEmailsCount(): number {
    return this.sentEmails.size
  }

  getEmailData(orderId: string): TicketEmailData | undefined {
    return this.sentEmails.get(orderId)
  }

  clearSentEmails(): void {
    this.sentEmails.clear()
  }
}

// Export singleton instance
export const ticketEmailService = new MockTicketEmailService()
