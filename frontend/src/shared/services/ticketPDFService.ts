/**
 * Ticket PDF Generation Service
 * Generates professional PDF tickets with QR codes
 */

import jsPDF from 'jspdf'

export interface TicketPDFData {
  orderId: string
  eventName: string
  eventDate: string
  eventTime: string
  eventLocation: string
  eventAddress: string
  tickets: Array<{
    ticketNumber: string
    ticketType: string
    ticketPrice: string
    attendeeName: string
    attendeeEmail: string
    qrCodeDataURL: string
  }>
  orderTotal: string
  purchaseDate: string
}

/**
 * Generate PDF for a single ticket
 */
export const generateSingleTicketPDF = (
  ticketData: TicketPDFData['tickets'][0],
  eventData: Omit<TicketPDFData, 'tickets' | 'orderTotal' | 'purchaseDate'>
): jsPDF => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 20

  // Header - Event Name
  doc.setFillColor(7, 89, 133) // Ocean blue 800
  doc.rect(0, 0, pageWidth, 40, 'F')
  
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(24)
  doc.setFont('helvetica', 'bold')
  doc.text(eventData.eventName, pageWidth / 2, 20, { align: 'center' })
  
  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')
  doc.text(eventData.eventDate, pageWidth / 2, 30, { align: 'center' })

  // Reset text color for body
  doc.setTextColor(0, 0, 0)
  let yPos = 60

  // Ticket Type Badge
  doc.setFillColor(224, 242, 254) // Ocean blue 100
  doc.roundedRect(margin, yPos, 80, 12, 3, 3, 'F')
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(7, 89, 133) // Ocean blue 800
  doc.text(ticketData.ticketType, margin + 40, yPos + 8, { align: 'center' })
  
  yPos += 25

  // Ticket Number
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text('Ticket Number:', margin, yPos)
  doc.setFont('helvetica', 'bold')
  doc.text(ticketData.ticketNumber, margin + 50, yPos)
  
  yPos += 10

  // Attendee Information
  doc.setFont('helvetica', 'normal')
  doc.text('Attendee:', margin, yPos)
  doc.setFont('helvetica', 'bold')
  doc.text(ticketData.attendeeName, margin + 50, yPos)
  
  yPos += 10
  
  doc.setFont('helvetica', 'normal')
  doc.text('Email:', margin, yPos)
  doc.text(ticketData.attendeeEmail, margin + 50, yPos)
  
  yPos += 10
  
  doc.text('Price:', margin, yPos)
  doc.setFont('helvetica', 'bold')
  doc.text(ticketData.ticketPrice, margin + 50, yPos)

  yPos += 20

  // Event Details Section
  doc.setDrawColor(229, 231, 235) // Gray 200
  doc.line(margin, yPos, pageWidth - margin, yPos)
  yPos += 10

  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(7, 89, 133)
  doc.text('Event Details', margin, yPos)
  
  yPos += 12
  
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.setFont('helvetica', 'normal')
  
  doc.text('Date & Time:', margin, yPos)
  doc.text(`${eventData.eventDate} at ${eventData.eventTime}`, margin + 50, yPos)
  
  yPos += 10
  
  doc.text('Location:', margin, yPos)
  doc.text(eventData.eventLocation, margin + 50, yPos)
  
  yPos += 10
  
  doc.text('Address:', margin, yPos)
  const addressLines = doc.splitTextToSize(eventData.eventAddress, pageWidth - margin - 60)
  doc.text(addressLines, margin + 50, yPos)
  
  yPos += (addressLines.length * 7) + 15

  // QR Code Section
  doc.setDrawColor(229, 231, 235)
  doc.line(margin, yPos, pageWidth - margin, yPos)
  yPos += 10

  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(7, 89, 133)
  doc.text('Check-In QR Code', margin, yPos)
  
  yPos += 10

  // Add QR Code
  if (ticketData.qrCodeDataURL) {
    const qrSize = 60
    const qrX = (pageWidth - qrSize) / 2
    doc.addImage(ticketData.qrCodeDataURL, 'PNG', qrX, yPos, qrSize, qrSize)
    yPos += qrSize + 10
  }

  // Instructions
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(107, 114, 128) // Gray 500
  const instructions = 'Present this QR code at the event entrance for check-in. Keep this ticket safe and accessible on your device or print it out.'
  const instructionLines = doc.splitTextToSize(instructions, pageWidth - (margin * 2))
  doc.text(instructionLines, pageWidth / 2, yPos, { align: 'center' })

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 20
  doc.setDrawColor(229, 231, 235)
  doc.line(margin, footerY - 5, pageWidth - margin, footerY - 5)
  doc.setFontSize(8)
  doc.setTextColor(156, 163, 175) // Gray 400
  doc.text('This ticket is non-transferable and valid for one entry only.', pageWidth / 2, footerY, { align: 'center' })
  doc.text('For support, contact: support@magazinemanager.com', pageWidth / 2, footerY + 5, { align: 'center' })

  return doc
}

/**
 * Generate PDF with all tickets in order
 */
export const generateAllTicketsPDF = (data: TicketPDFData): jsPDF => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 20

  // Cover Page
  doc.setFillColor(7, 89, 133) // Ocean blue 800
  doc.rect(0, 0, pageWidth, 60, 'F')
  
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(28)
  doc.setFont('helvetica', 'bold')
  doc.text('Order Confirmation', pageWidth / 2, 25, { align: 'center' })
  
  doc.setFontSize(14)
  doc.setFont('helvetica', 'normal')
  doc.text(data.eventName, pageWidth / 2, 40, { align: 'center' })
  doc.text(data.eventDate, pageWidth / 2, 50, { align: 'center' })

  // Order Summary
  let yPos = 80
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.text('Order Summary', margin, yPos)
  
  yPos += 12
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  
  doc.text('Order Number:', margin, yPos)
  doc.setFont('helvetica', 'bold')
  doc.text(data.gsContractsID, margin + 50, yPos)
  
  yPos += 8
  doc.setFont('helvetica', 'normal')
  doc.text('Purchase Date:', margin, yPos)
  doc.text(data.purchaseDate, margin + 50, yPos)
  
  yPos += 8
  doc.text('Total Tickets:', margin, yPos)
  doc.text(data.tickets.length.toString(), margin + 50, yPos)
  
  yPos += 8
  doc.text('Total Amount:', margin, yPos)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.text(data.orderTotal, margin + 50, yPos)

  yPos += 15
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(107, 114, 128)
  const note = 'Each ticket is on a separate page below. You can print all tickets or individual pages as needed.'
  const noteLines = doc.splitTextToSize(note, pageWidth - (margin * 2))
  doc.text(noteLines, margin, yPos)

  // Add each ticket on a new page
  data.tickets.forEach((ticket) => {
    doc.addPage()
    
    const ticketDoc = generateSingleTicketPDF(ticket, {
      orderId: data.gsContractsID,
      eventName: data.eventName,
      eventDate: data.eventDate,
      eventTime: data.eventTime,
      eventLocation: data.eventLocation,
      eventAddress: data.eventAddress
    })

    // Copy the ticket page content
    const pageCount = (ticketDoc as any).internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      if (i > 1) doc.addPage()
      
      // Get the page content and add it
      const pageContent = ticketDoc.internal.pages[i]
      if (pageContent) {
        doc.internal.pages[doc.internal.getCurrentPageInfo().pageNumber] = pageContent
      }
    }
  })

  return doc
}

/**
 * Download PDF tickets
 */
export const downloadTicketsPDF = async (data: TicketPDFData): Promise<void> => {
  try {
    const doc = generateAllTicketsPDF(data)
    const filename = `tickets-${data.gsContractsID}.pdf`
    doc.save(filename)
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw new Error('Failed to generate PDF tickets')
  }
}

/**
 * Download single ticket PDF
 */
export const downloadSingleTicketPDF = async (
  ticketData: TicketPDFData['tickets'][0],
  eventData: Omit<TicketPDFData, 'tickets' | 'orderTotal' | 'purchaseDate'>
): Promise<void> => {
  try {
    const doc = generateSingleTicketPDF(ticketData, eventData)
    const filename = `ticket-${ticketData.ticketNumber}.pdf`
    doc.save(filename)
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw new Error('Failed to generate PDF ticket')
  }
}

/**
 * Get PDF as blob for email attachment
 */
export const getTicketsPDFBlob = async (data: TicketPDFData): Promise<Blob> => {
  try {
    const doc = generateAllTicketsPDF(data)
    return doc.output('blob')
  } catch (error) {
    console.error('Error generating PDF blob:', error)
    throw new Error('Failed to generate PDF blob')
  }
}
