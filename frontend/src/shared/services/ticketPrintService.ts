/**
 * Ticket Print Service
 * Handles printing and PDF generation for event tickets
 */

import { downloadTicketsPDF as downloadPDF, TicketPDFData } from './ticketPDFService'

export interface TicketPrintData {
  orderId: string
  eventName: string
  eventDate: string
  eventLocation: string
  tickets: Array<{
    ticketNumber: string
    ticketType: string
    attendeeName: string
    attendeeEmail: string
    qrCodeDataURL: string
  }>
}

export interface TicketPrintServiceInterface {
  /**
   * Generate printable HTML for tickets
   */
  generatePrintHTML(data: TicketPrintData): string

  /**
   * Open print dialog with tickets
   */
  printTickets(data: TicketPrintData): void

  /**
   * Generate PDF for tickets (returns blob URL)
   */
  generatePDF(data: TicketPrintData): Promise<string>

  /**
   * Download tickets as PDF
   */
  downloadTicketsPDF(data: TicketPrintData, filename?: string): Promise<void>
}

/**
 * Ticket Print Service Implementation
 */
export class TicketPrintService implements TicketPrintServiceInterface {
  generatePrintHTML(data: TicketPrintData): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Event Tickets - ${data.eventName}</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.4;
      color: #1f2937;
    }
    
    .page-break {
      page-break-after: always;
    }
    
    .ticket-page {
      width: 210mm;
      height: 297mm;
      padding: 20mm;
      background: white;
      position: relative;
    }
    
    .ticket {
      border: 2px solid #075985;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 20mm;
      background: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    
    .ticket-header {
      border-bottom: 2px dashed #d1d5db;
      padding-bottom: 16px;
      margin-bottom: 16px;
    }
    
    .event-name {
      font-size: 24px;
      font-weight: 700;
      color: #075985;
      margin-bottom: 8px;
    }
    
    .event-details {
      font-size: 14px;
      color: #6b7280;
    }
    
    .event-details p {
      margin: 4px 0;
    }
    
    .ticket-body {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
    }
    
    .ticket-info {
      flex: 1;
    }
    
    .ticket-type {
      display: inline-block;
      background-color: #dbeafe;
      color: #075985;
      padding: 6px 16px;
      border-radius: 16px;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    
    .info-row {
      margin: 12px 0;
    }
    
    .info-label {
      font-size: 12px;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    
    .info-value {
      font-size: 16px;
      color: #1f2937;
      font-weight: 500;
    }
    
    .ticket-number {
      font-family: 'Courier New', monospace;
      font-size: 14px;
      background-color: #f3f4f6;
      padding: 4px 8px;
      border-radius: 4px;
    }
    
    .qr-section {
      text-align: center;
      padding: 16px;
      background-color: #f9fafb;
      border-radius: 8px;
      border: 2px solid #e5e7eb;
    }
    
    .qr-code {
      width: 180px;
      height: 180px;
      border: 2px solid #d1d5db;
      border-radius: 4px;
      padding: 8px;
      background: white;
    }
    
    .qr-label {
      font-size: 12px;
      color: #6b7280;
      margin-top: 8px;
      font-weight: 500;
    }
    
    .ticket-footer {
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid #e5e7eb;
      font-size: 11px;
      color: #9ca3af;
      text-align: center;
    }
    
    .important-notice {
      background-color: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 12px;
      margin-top: 16px;
      border-radius: 4px;
    }
    
    .important-notice p {
      font-size: 12px;
      color: #78350f;
      margin: 4px 0;
    }
    
    @media print {
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      
      .ticket {
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  ${data.tickets.map((ticket, index) => `
    <div class="ticket-page${index < data.tickets.length - 1 ? ' page-break' : ''}">
      <div class="ticket">
        <div class="ticket-header">
          <h1 class="event-name">${data.eventName}</h1>
          <div class="event-details">
            <p><strong>📅 Date:</strong> ${data.eventDate}</p>
            <p><strong>📍 Location:</strong> ${data.eventLocation}</p>
            <p><strong>🎫 Order:</strong> ${data.gsContractsID}</p>
          </div>
        </div>
        
        <div class="ticket-body">
          <div class="ticket-info">
            <div class="ticket-type">${ticket.ticketType}</div>
            
            <div class="info-row">
              <div class="info-label">Ticket Number</div>
              <div class="info-value">
                <span class="ticket-number">${ticket.ticketNumber}</span>
              </div>
            </div>
            
            <div class="info-row">
              <div class="info-label">Attendee Name</div>
              <div class="info-value">${ticket.attendeeName}</div>
            </div>
            
            <div class="info-row">
              <div class="info-label">Email</div>
              <div class="info-value">${ticket.attendeeEmail}</div>
            </div>
            
            <div class="important-notice">
              <p><strong>⚠️ Important:</strong></p>
              <p>• Present this QR code at the event entrance</p>
              <p>• Each ticket can only be used once</p>
              <p>• Keep this ticket safe and secure</p>
            </div>
          </div>
          
          <div class="qr-section">
            <img src="${ticket.qrCodeDataURL}" alt="QR Code" class="qr-code" />
            <p class="qr-label">SCAN AT ENTRANCE</p>
          </div>
        </div>
        
        <div class="ticket-footer">
          <p>This ticket is valid for one-time entry only. Duplication or alteration will void the ticket.</p>
          <p>For support, please contact the event organizer.</p>
        </div>
      </div>
    </div>
  `).join('')}
</body>
</html>
    `.trim()
  }

  printTickets(data: TicketPrintData): void {
    const printHTML = this.generatePrintHTML(data)
    
    // Create a hidden iframe for printing
    const iframe = document.createElement('iframe')
    iframe.style.position = 'fixed'
    iframe.style.right = '0'
    iframe.style.bottom = '0'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = 'none'
    
    document.body.appendChild(iframe)
    
    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document
    if (!iframeDoc) {
      console.error('Failed to access iframe document')
      document.body.removeChild(iframe)
      return
    }
    
    iframeDoc.open()
    iframeDoc.write(printHTML)
    iframeDoc.close()
    
    // Wait for images to load before printing
    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow?.print()
        
        // Clean up after printing
        setTimeout(() => {
          document.body.removeChild(iframe)
        }, 1000)
      }, 250)
    }
  }

  async generatePDF(data: TicketPrintData): Promise<string> {
    // Convert TicketPrintData to TicketPDFData format
    const _pdfData: TicketPDFData = {
      orderId: data.gsContractsID,
      eventName: data.eventName,
      eventDate: data.eventDate,
      eventTime: '', // Will be extracted from eventDate if needed
      eventLocation: data.eventLocation,
      eventAddress: data.eventLocation, // Using location as address
      tickets: data.tickets.map(t => ({ ...t, ticketPrice: '' })),
      orderTotal: '', // Will be calculated if needed
      purchaseDate: new Date().toLocaleDateString()
    }
    
    // Generate PDF and return as blob URL (for compatibility)
    const printHTML = this.generatePrintHTML(data)
    const blob = new Blob([printHTML], { type: 'text/html' })
    return URL.createObjectURL(blob)
  }

  async downloadTicketsPDF(data: TicketPrintData): Promise<void> {
    // Convert TicketPrintData to TicketPDFData format
    const pdfData: TicketPDFData = {
      orderId: data.gsContractsID,
      eventName: data.eventName,
      eventDate: data.eventDate,
      eventTime: '', // Will be extracted from eventDate if needed
      eventLocation: data.eventLocation,
      eventAddress: data.eventLocation, // Using location as address
      tickets: data.tickets.map(t => ({ ...t, ticketPrice: '' })),
      orderTotal: '', // Will be calculated if needed
      purchaseDate: new Date().toLocaleDateString()
    }
    
    // Use the new PDF service to generate and download professional PDF
    await downloadPDF(pdfData)
  }
}

// Export singleton instance
export const ticketPrintService = new TicketPrintService()
