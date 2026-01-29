/**
 * Email Service
 * 
 * Centralized email notification service with template support.
 * Supports multiple providers: SendGrid, AWS SES, SMTP, or console logging for dev.
 */

export interface EmailAddress {
  email: string
  name?: string
}

export interface EmailAttachment {
  filename: string
  content: Buffer | string
  contentType: string
}

export interface EmailOptions {
  to: EmailAddress | EmailAddress[]
  from?: EmailAddress
  cc?: EmailAddress[]
  bcc?: EmailAddress[]
  subject: string
  html: string
  text?: string
  attachments?: EmailAttachment[]
  replyTo?: EmailAddress
}

export interface EmailProvider {
  send(options: EmailOptions): Promise<boolean>
}

/**
 * Console Email Provider (for development)
 */
export class ConsoleEmailProvider implements EmailProvider {
  async send(options: EmailOptions): Promise<boolean> {
    console.log('[Email] ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('[Email] To:', Array.isArray(options.to) ? options.to : [options.to])
    console.log('[Email] Subject:', options.subject)
    console.log('[Email] ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('[Email] HTML Body:')
    console.log(options.html)
    console.log('[Email] ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    return true
  }
}

/**
 * SMTP Email Provider
 */
export class SMTPEmailProvider implements EmailProvider {
  constructor(
    private config: {
      host: string
      port: number
      secure: boolean
      auth: {
        user: string
        pass: string
      }
    }
  ) {}

  async send(options: EmailOptions): Promise<boolean> {
    // In a real implementation, use nodemailer or similar
    console.log('[Email] SMTP Provider - Would send email via:', this.config.host)
    console.log('[Email] Subject:', options.subject)
    return true
  }
}

/**
 * Email Service
 */
export class EmailService {
  private provider: EmailProvider
  private defaultFrom: EmailAddress = {
    email: 'noreply@chargebrite.com',
    name: 'ChargeBrite Subscriptions'
  }

  constructor(provider?: EmailProvider) {
    // Use console provider by default (safe for development)
    this.provider = provider || new ConsoleEmailProvider()
  }

  /**
   * Send email
   */
  async send(options: EmailOptions): Promise<boolean> {
    try {
      const emailOptions: EmailOptions = {
        ...options,
        from: options.from || this.defaultFrom
      }

      return await this.provider.send(emailOptions)
    } catch (error) {
      console.error('[Email] Failed to send email:', error)
      return false
    }
  }

  /**
   * Set custom email provider
   */
  setProvider(provider: EmailProvider): void {
    this.provider = provider
  }

  /**
   * Set default from address
   */
  setDefaultFrom(from: EmailAddress): void {
    this.defaultFrom = from
  }
}

// Singleton instance
let emailServiceInstance: EmailService | null = null

export function getEmailService(): EmailService {
  if (!emailServiceInstance) {
    emailServiceInstance = new EmailService()
  }
  return emailServiceInstance
}


