/**
 * Email Scheduler Service
 * Handles scheduling and sending of automated email reminders
 */
import { emailNotificationService } from './emailNotificationService'
import { Event } from '@/features/events/types'
import { Sponsorship } from '@/features/sponsorships/types'

export interface ScheduledEmail {
  id: string
  type: 'event_reminder' | 'payment_reminder' | 'contract_expiry'
  scheduledFor: Date
  data: any
  status: 'pending' | 'sent' | 'failed'
  attempts: number
}

/**
 * Email Scheduler Service Class
 */
export class EmailSchedulerService {
  private scheduledEmails: ScheduledEmail[] = []
  private nextId = 1

  /**
   * Schedule event reminder emails
   */
  async scheduleEventReminders(
    event: Event,
    attendees: Array<{ email: string; name: string; ticketNumber: string }>
  ): Promise<void> {
    const eventDate = new Date(event.startDate)
    const now = new Date()
    const reminderIntervals = [7, 3, 1]

    for (const days of reminderIntervals) {
      const reminderDate = new Date(eventDate)
      reminderDate.setDate(reminderDate.getDate() - days)

      if (reminderDate > now) {
        for (const attendee of attendees) {
          this.scheduledEmails.push({
            id: `reminder-${this.nextId++}`,
            type: 'event_reminder',
            scheduledFor: reminderDate,
            data: { event, ...attendee, daysUntilEvent: days },
            status: 'pending',
            attempts: 0,
          })
        }
      }
    }
  }

  /**
   * Schedule payment reminder emails
   */
  async schedulePaymentReminders(
    sponsorship: Sponsorship,
    paymentAmount: number,
    dueDate: Date
  ): Promise<void> {
    const now = new Date()
    const reminderIntervals = [7, 1]

    for (const days of reminderIntervals) {
      const reminderDate = new Date(dueDate)
      reminderDate.setDate(reminderDate.getDate() - days)

      if (reminderDate > now) {
        this.scheduledEmails.push({
          id: `payment-${this.nextId++}`,
          type: 'payment_reminder',
          scheduledFor: reminderDate,
          data: { sponsorship, paymentAmount, dueDate, sponsorEmail: sponsorship.sponsorEmail },
          status: 'pending',
          attempts: 0,
        })
      }
    }
  }

  /**
   * Process scheduled emails that are due
   */
  async processScheduledEmails(): Promise<void> {
    const now = new Date()
    const dueEmails = this.scheduledEmails.filter(
      email => email.status === 'pending' && email.scheduledFor <= now
    )

    for (const email of dueEmails) {
      try {
        await this.sendScheduledEmail(email)
        email.status = 'sent'
      } catch (error) {
        email.attempts++
        if (email.attempts >= 3) {
          email.status = 'failed'
        }
      }
    }
  }

  private async sendScheduledEmail(email: ScheduledEmail): Promise<void> {
    switch (email.type) {
      case 'event_reminder':
        await emailNotificationService.sendEventReminder(email.data)
        break
      case 'payment_reminder':
        await emailNotificationService.sendPaymentReminder(
          email.data.sponsorship,
          email.data.paymentAmount,
          email.data.DueDate,
          email.data.sponsorEmail
        )
        break
    }
  }

  getScheduledEmails(): ScheduledEmail[] {
    return [...this.scheduledEmails]
  }
}

export const emailSchedulerService = new EmailSchedulerService()
