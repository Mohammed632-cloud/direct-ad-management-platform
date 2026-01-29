/**
 * Payment Service Interface and Mock Implementation
 * Handles payment processing for both ticket purchases and sponsorship payments
 */

export interface PaymentMethod {
  id: string;
  type: 'card' | 'digital_wallet' | 'bank_transfer';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'cancelled';
  paymentMethodId?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface RefundRequest {
  paymentIntentId: string;
  amount?: number; // Partial refund if specified, full refund if omitted
  reason?: string;
  metadata?: Record<string, unknown>;
}

export interface Refund {
  id: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed';
  reason?: string;
  createdAt: Date;
}

export interface PaymentServiceInterface {
  /**
   * Create a payment intent for processing
   */
  createPaymentIntent(
    amount: number,
    currency: string,
    metadata?: Record<string, unknown>
  ): Promise<PaymentIntent>;

  /**
   * Confirm and process a payment
   */
  confirmPayment(
    paymentIntentId: string,
    paymentMethodId: string
  ): Promise<PaymentIntent>;

  /**
   * Get payment intent details
   */
  getPaymentIntent(paymentIntentId: string): Promise<PaymentIntent>;

  /**
   * Process a refund
   */
  processRefund(request: RefundRequest): Promise<Refund>;

  /**
   * Get refund details
   */
  getRefund(refundId: string): Promise<Refund>;

  /**
   * Validate payment method
   */
  validatePaymentMethod(paymentMethodId: string): Promise<boolean>;

  /**
   * Calculate fees for a payment amount
   */
  calculateFees(amount: number, currency: string): Promise<{
    platformFee: number;
    processingFee: number;
    total: number;
  }>;
}

/**
 * Mock Payment Service Implementation
 * Simulates payment processing for development and testing
 */
export class MockPaymentService implements PaymentServiceInterface {
  private paymentIntents: Map<string, PaymentIntent> = new Map();
  private refunds: Map<string, Refund> = new Map();

  async createPaymentIntent(
    amount: number,
    currency: string,
    metadata?: Record<string, unknown>
  ): Promise<PaymentIntent> {
    const intent: PaymentIntent = {
      id: `pi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      amount,
      currency,
      status: 'pending',
      metadata,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.paymentIntents.set(intent.id, intent);
    return intent;
  }

  async confirmPayment(
    paymentIntentId: string,
    paymentMethodId: string
  ): Promise<PaymentIntent> {
    const intent = this.paymentIntents.get(paymentIntentId);
    if (!intent) {
      throw new Error('Payment intent not found');
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate 95% success rate
    const success = Math.random() > 0.05;

    intent.status = success ? 'succeeded' : 'failed';
    intent.paymentMethodId = paymentMethodId;
    intent.updatedAt = new Date();

    this.paymentIntents.set(paymentIntentId, intent);
    return intent;
  }

  async getPaymentIntent(paymentIntentId: string): Promise<PaymentIntent> {
    const intent = this.paymentIntents.get(paymentIntentId);
    if (!intent) {
      throw new Error('Payment intent not found');
    }
    return intent;
  }

  async processRefund(request: RefundRequest): Promise<Refund> {
    const intent = this.paymentIntents.get(request.paymentIntentId);
    if (!intent) {
      throw new Error('Payment intent not found');
    }

    if (intent.status !== 'succeeded') {
      throw new Error('Cannot refund a payment that has not succeeded');
    }

    const refundAmount = request.total ?? intent.total;
    if (refundAmount > intent.total) {
      throw new Error('Refund amount cannot exceed payment amount');
    }

    const refund: Refund = {
      id: `re_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      paymentIntentId: request.paymentIntentId,
      amount: refundAmount,
      currency: intent.currency,
      status: 'pending',
      reason: request.reason,
      createdAt: new Date(),
    };

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    refund.status = 'succeeded';
    this.refunds.set(refund.id, refund);

    return refund;
  }

  async getRefund(refundId: string): Promise<Refund> {
    const refund = this.refunds.get(refundId);
    if (!refund) {
      throw new Error('Refund not found');
    }
    return refund;
  }

  async validatePaymentMethod(paymentMethodId: string): Promise<boolean> {
    // Mock validation - always returns true for non-empty IDs
    return paymentMethodId.length > 0;
  }

  async calculateFees(
    amount: number
  ): Promise<{ platformFee: number; processingFee: number; total: number }> {
    // Mock fee calculation
    // Platform fee: 2.5% of amount
    // Processing fee: 2.9% + $0.30
    const platformFee = Math.round(amount * 0.025);
    const processingFee = Math.round(amount * 0.029 + 30); // $0.30 = 30 cents

    return {
      platformFee,
      processingFee,
      total: platformFee + processingFee,
    };
  }
}

// Export singleton instance
export const paymentService = new MockPaymentService();
