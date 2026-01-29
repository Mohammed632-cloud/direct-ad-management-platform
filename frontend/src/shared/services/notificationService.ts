/**
 * Notification Service Interface and Mock Implementation
 * Handles email and SMS notifications for events and sponsorships
 */

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  variables: string[];
}

export interface EmailNotification {
  to: string | string[];
  subject: string;
  body: string;
  html?: string;
  templateId?: string;
  variables?: Record<string, unknown>;
  attachments?: EmailAttachment[];
}

export interface EmailAttachment {
  filename: string;
  content: string | Buffer;
  contentType: string;
}

export interface SMSNotification {
  to: string | string[];
  message: string;
  templateId?: string;
  variables?: Record<string, unknown>;
}

export interface NotificationResult {
  id: string;
  status: 'sent' | 'failed' | 'queued';
  sentAt?: Date;
  error?: string;
}

export interface NotificationServiceInterface {
  /**
   * Send an email notification
   */
  sendEmail(notification: EmailNotification): Promise<NotificationResult>;

  /**
   * Send an SMS notification
   */
  sendSMS(notification: SMSNotification): Promise<NotificationResult>;

  /**
   * Send bulk email notifications
   */
  sendBulkEmail(
    notifications: EmailNotification[]
  ): Promise<NotificationResult[]>;

  /**
   * Send bulk SMS notifications
   */
  sendBulkSMS(notifications: SMSNotification[]): Promise<NotificationResult[]>;

  /**
   * Get email template
   */
  getEmailTemplate(templateId: string): Promise<EmailTemplate>;

  /**
   * Get SMS template
   */
  getSMSTemplate(templateId: string): Promise<{ id: string; message: string }>;

  /**
   * Render template with variables
   */
  renderTemplate(template: string, variables: Record<string, unknown>): string;
}

/**
 * Mock Notification Service Implementation
 * Simulates email and SMS sending for development and testing
 */
export class MockNotificationService implements NotificationServiceInterface {
  private sentNotifications: NotificationResult[] = [];
  private emailTemplates: Map<string, EmailTemplate> = new Map();
  private smsTemplates: Map<string, { id: string; message: string }> =
    new Map();

  constructor() {
    this.initializeTemplates();
  }

  private initializeTemplates() {
    // Email templates
    this.emailTemplates.set('ticket-confirmation', {
      id: 'ticket-confirmation',
      name: 'Ticket Purchase Confirmation',
      subject: 'Your tickets for {{eventName}}',
      body: 'Thank you for purchasing tickets to {{eventName}}. Your order number is {{orderNumber}}.',
      variables: ['eventName', 'orderNumber', 'ticketCount', 'totalAmount'],
    });

    this.emailTemplates.set('event-reminder', {
      id: 'event-reminder',
      name: 'Event Reminder',
      subject: 'Reminder: {{eventName}} is coming up!',
      body: 'This is a reminder that {{eventName}} is happening on {{eventDate}}.',
      variables: ['eventName', 'eventDate', 'venue'],
    });

    this.emailTemplates.set('sponsorship-confirmation', {
      id: 'sponsorship-confirmation',
      name: 'Sponsorship Confirmation',
      subject: 'Sponsorship Confirmed - {{packageName}}',
      body: 'Thank you for becoming a sponsor! Your {{packageName}} sponsorship has been confirmed.',
      variables: ['packageName', 'sponsorName', 'amount'],
    });

    this.emailTemplates.set('contract-signature', {
      id: 'contract-signature',
      name: 'Contract Signature Request',
      subject: 'Please sign your sponsorship contract',
      body: 'Your sponsorship contract is ready for signature. Please review and sign at your earliest convenience.',
      variables: ['sponsorName', 'contractUrl'],
    });

    // SMS templates
    this.smsTemplates.set('event-reminder-sms', {
      id: 'event-reminder-sms',
      message: '{{eventName}} is tomorrow at {{time}}! See you there!',
    });

    this.smsTemplates.set('check-in-confirmation', {
      id: 'check-in-confirmation',
      message: 'Welcome to {{eventName}}! You have been checked in successfully.',
    });
  }

  async sendEmail(notification: EmailNotification): Promise<NotificationResult> {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    let body = notification.body;
    let subject = notification.subject;

    // Render template if templateId provided
    if (notification.templateId && notification.variables) {
      const template = await this.getEmailTemplate(notification.templateId);
      body = this.renderTemplate(template.body, notification.variables);
      subject = this.renderTemplate(template.subject, notification.variables);
    }

    // Simulate 98% success rate
    const success = Math.random() > 0.02;

    const result: NotificationResult = {
      id: `email_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      status: success ? 'sent' : 'failed',
      sentAt: success ? new Date() : undefined,
      error: success ? undefined : 'Failed to send email',
    };

    this.sentNotifications.push(result);

    // Log for development
    console.log('📧 Email sent:', {
      to: notification.to,
      subject,
      body: body.substring(0, 100) + '...',
      status: result.status,
    });

    return result;
  }

  async sendSMS(notification: SMSNotification): Promise<NotificationResult> {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    let message = notification.message;

    // Render template if templateId provided
    if (notification.templateId && notification.variables) {
      const template = await this.getSMSTemplate(notification.templateId);
      message = this.renderTemplate(template.message, notification.variables);
    }

    // Simulate 97% success rate
    const success = Math.random() > 0.03;

    const result: NotificationResult = {
      id: `sms_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      status: success ? 'sent' : 'failed',
      sentAt: success ? new Date() : undefined,
      error: success ? undefined : 'Failed to send SMS',
    };

    this.sentNotifications.push(result);

    // Log for development
    console.log('📱 SMS sent:', {
      to: notification.to,
      message,
      status: result.status,
    });

    return result;
  }

  async sendBulkEmail(
    notifications: EmailNotification[]
  ): Promise<NotificationResult[]> {
    const results = await Promise.all(
      notifications.map((notification) => this.sendEmail(notification))
    );
    return results;
  }

  async sendBulkSMS(
    notifications: SMSNotification[]
  ): Promise<NotificationResult[]> {
    const results = await Promise.all(
      notifications.map((notification) => this.sendSMS(notification))
    );
    return results;
  }

  async getEmailTemplate(templateId: string): Promise<EmailTemplate> {
    const template = this.emailTemplates.get(templateId);
    if (!template) {
      throw new Error(`Email template not found: ${templateId}`);
    }
    return template;
  }

  async getSMSTemplate(
    templateId: string
  ): Promise<{ id: string; message: string }> {
    const template = this.smsTemplates.get(templateId);
    if (!template) {
      throw new Error(`SMS template not found: ${templateId}`);
    }
    return template;
  }

  renderTemplate(template: string, variables: Record<string, unknown>): string {
    let rendered = template;
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      rendered = rendered.replace(regex, String(value));
    });
    return rendered;
  }

  // Helper method for testing
  getSentNotifications(): NotificationResult[] {
    return this.sentNotifications;
  }
}

// Export singleton instance
export const notificationService = new MockNotificationService();
