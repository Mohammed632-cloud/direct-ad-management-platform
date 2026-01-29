/**
 * QR Code Service
 * Handles QR code generation and validation for event tickets
 */

export interface QRCodeData {
  ticketId: string;
  eventId: string;
  attendeeEmail: string;
  issuedAt: Date;
  expiresAt?: Date;
}

export interface QRCodeValidationResult {
  valid: boolean;
  ticketId?: string;
  eventId?: string;
  attendeeEmail?: string;
  error?: string;
  alreadyUsed?: boolean;
  expired?: boolean;
}

export interface QRCodeServiceInterface {
  /**
   * Generate a QR code for a ticket
   */
  generateQRCode(data: QRCodeData): Promise<string>;

  /**
   * Generate QR code as data URL (for embedding in emails/PDFs)
   */
  generateQRCodeDataURL(data: QRCodeData): Promise<string>;

  /**
   * Validate a QR code
   */
  validateQRCode(qrCode: string): Promise<QRCodeValidationResult>;

  /**
   * Mark a QR code as used (for check-in)
   */
  markAsUsed(qrCode: string): Promise<void>;

  /**
   * Check if a QR code has been used
   */
  isUsed(qrCode: string): Promise<boolean>;

  /**
   * Decode QR code data
   */
  decodeQRCode(qrCode: string): Promise<QRCodeData>;
}

/**
 * Mock QR Code Service Implementation
 * Simulates QR code generation and validation for development and testing
 */
export class MockQRCodeService implements QRCodeServiceInterface {
  private usedCodes: Set<string> = new Set();
  private generatedCodes: Map<string, QRCodeData> = new Map();

  async generateQRCode(data: QRCodeData): Promise<string> {
    // Generate a unique QR code string
    const payload = JSON.stringify({
      ticketId: data.ticketId,
      eventId: data.eventId,
      attendeeEmail: data.attendeeEmail,
      issuedAt: data.issuedAt.toISOString(),
      expiresAt: data.expiresAt?.toISOString(),
    });

    // Create a hash-like string (in production, this would be a real QR code)
    const qrCode = `QR_${Buffer.from(payload).toString('base64')}`;

    // Store the mapping
    this.generatedCodes.set(qrCode, data);

    return qrCode;
  }

  async generateQRCodeDataURL(data: QRCodeData): Promise<string> {
    const qrCode = await this.generateQRCode(data);

    // In production, this would generate an actual QR code image
    // For mock, we'll return a data URL with SVG
    const svg = this.generateMockQRCodeSVG(qrCode);
    const dataURL = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

    return dataURL;
  }

  private generateMockQRCodeSVG(qrCode: string): string {
    // Generate a simple SVG representation of a QR code
    // In production, use a library like qrcode or qr-image
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="white"/>
        <rect x="10" y="10" width="30" height="30" fill="black"/>
        <rect x="160" y="10" width="30" height="30" fill="black"/>
        <rect x="10" y="160" width="30" height="30" fill="black"/>
        <rect x="50" y="50" width="100" height="100" fill="black"/>
        <rect x="70" y="70" width="60" height="60" fill="white"/>
        <text x="100" y="105" text-anchor="middle" font-size="8" fill="black">
          ${qrCode.substring(0, 20)}...
        </text>
      </svg>
    `;
  }

  async validateQRCode(qrCode: string): Promise<QRCodeValidationResult> {
    try {
      const data = await this.decodeQRCode(qrCode);

      // Check if already used
      if (this.usedCodes.has(qrCode)) {
        return {
          valid: false,
          ticketId: data.ticketId,
          eventId: data.eventId,
          attendeeEmail: data.attendeeEmail,
          error: 'Ticket has already been used',
          alreadyUsed: true,
        };
      }

      // Check if expired
      if (data.expiresAt && new Date() > data.expiresAt) {
        return {
          valid: false,
          ticketId: data.ticketId,
          eventId: data.eventId,
          attendeeEmail: data.attendeeEmail,
          error: 'Ticket has expired',
          expired: true,
        };
      }

      return {
        valid: true,
        ticketId: data.ticketId,
        eventId: data.eventId,
        attendeeEmail: data.attendeeEmail,
      };
    } catch (error) {
      return {
        valid: false,
        error: error instanceof Error ? error.message : 'Invalid QR code',
      };
    }
  }

  async markAsUsed(qrCode: string): Promise<void> {
    const validation = await this.validateQRCode(qrCode);
    if (!validation.valid) {
      throw new Error(validation.error || 'Cannot mark invalid QR code as used');
    }

    this.usedCodes.add(qrCode);
  }

  async isUsed(qrCode: string): Promise<boolean> {
    return this.usedCodes.has(qrCode);
  }

  async decodeQRCode(qrCode: string): Promise<QRCodeData> {
    // Check if we have this code in our generated codes
    const storedData = this.generatedCodes.get(qrCode);
    if (storedData) {
      return storedData;
    }

    // Try to decode from the QR code string
    if (!qrCode.startsWith('QR_')) {
      throw new Error('Invalid QR code format');
    }

    try {
      const base64Payload = qrCode.substring(3);
      const payload = Buffer.from(base64Payload, 'base64').toString('utf-8');
      const parsed = JSON.parse(payload);

      const data: QRCodeData = {
        ticketId: parsed.ticketId,
        eventId: parsed.eventId,
        attendeeEmail: parsed.attendeeEmail,
        issuedAt: new Date(parsed.issuedAt),
        expiresAt: parsed.expiresAt ? new Date(parsed.expiresAt) : undefined,
      };

      return data;
    } catch (error) {
      throw new Error('Failed to decode QR code');
    }
  }

  // Helper methods for testing
  resetUsedCodes(): void {
    this.usedCodes.clear();
  }

  getUsedCodesCount(): number {
    return this.usedCodes.size;
  }

  getGeneratedCodesCount(): number {
    return this.generatedCodes.size;
  }
}

// Export singleton instance
export const qrCodeService = new MockQRCodeService();
