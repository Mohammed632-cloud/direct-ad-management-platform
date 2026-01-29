/**
 * PaymentCheckout Component
 * Reusable checkout component for both tickets and sponsorships
 * Integrates with payment service for secure payment processing
 */

import React, { useState } from 'react';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import { Card } from './card';
import { Spinner } from './Spinner';
import { Alert } from './alert';
import { paymentService, PaymentIntent } from '@/shared/services/paymentService';
import { CreditCard, Wallet, AlertCircle, CheckCircle } from 'lucide-react';

export interface PaymentCheckoutProps {
  amount: number;
  currency?: string;
  description?: string;
  metadata?: Record<string, unknown>;
  onSuccess: (paymentIntent: PaymentIntent) => void;
  onError?: (error: Error) => void;
  onCancel?: () => void;
  className?: string;
}

type PaymentMethodType = 'card' | 'digital_wallet';

export const PaymentCheckout: React.FC<PaymentCheckoutProps> = ({
  amount,
  currency = 'USD',
  description,
  metadata,
  onSuccess,
  onError,
  onCancel,
  className = '',
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Card details state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');

  // Format currency
  const formatAmount = (value: number, curr: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: curr,
    }).format(value / 100);
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(' ');
  };

  // Format expiry date
  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '');
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(value);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setCardExpiry(value);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 4 && /^\d*$/.test(value)) {
      setCardCvc(value);
    }
  };

  const validateCardDetails = (): boolean => {
    if (cardNumber.length !== 16) {
      setError('Please enter a valid 16-digit card number');
      return false;
    }
    if (cardExpiry.length !== 4) {
      setError('Please enter a valid expiry date (MM/YY)');
      return false;
    }
    if (cardCvc.length < 3) {
      setError('Please enter a valid CVC code');
      return false;
    }
    if (!cardName.trim()) {
      setError('Please enter the cardholder name');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (paymentMethod === 'card' && !validateCardDetails()) {
      return;
    }

    setIsProcessing(true);

    try {
      // Create payment intent
      const intent = await paymentService.createPaymentIntent(
        amount,
        currency,
        metadata
      );

      // Simulate payment method ID (in production, this would come from Stripe)
      const paymentMethodId = `pm_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Confirm payment
      const confirmedIntent = await paymentService.confirmPayment(
        intent.id,
        paymentMethodId
      );

      if (confirmedIntent.status === 'succeeded') {
        setSuccess(true);
        setTimeout(() => {
          onSuccess(confirmedIntent);
        }, 1500);
      } else {
        throw new Error('Payment failed. Please try again.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment processing failed';
      setError(errorMessage);
      if (onError) {
        onError(err instanceof Error ? err : new Error(errorMessage));
      }
    } finally {
      setIsProcessing(false);
    }
  };

  if (success) {
    return (
      <Card className={`p-6 ${className}`}>
        <div className="flex flex-col items-center justify-center space-y-4 py-8">
          <div className="rounded-full bg-green-100 p-3">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Payment Successful!</h3>
          <p className="text-sm text-gray-600">Your payment has been processed successfully.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`p-6 ${className}`}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Payment Summary */}
        <div className="border-b pb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Summary</h3>
          {description && (
            <p className="text-sm text-gray-600 mb-3">{description}</p>
          )}
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Total Amount:</span>
            <span className="text-2xl font-bold text-ocean-800">
              {formatAmount(amount, currency)}
            </span>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-ocean-600">Payment Method</Label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              className={`flex items-center justify-center space-x-2 p-4 border-2 rounded-lg transition-colors ${
                paymentMethod === 'card'
                  ? 'border-ocean-500 bg-ocean-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <CreditCard className="h-5 w-5" />
              <span className="font-medium">Card</span>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('digital_wallet')}
              className={`flex items-center justify-center space-x-2 p-4 border-2 rounded-lg transition-colors ${
                paymentMethod === 'digital_wallet'
                  ? 'border-ocean-500 bg-ocean-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Wallet _className="h-5 w-5" />
              <span className="font-medium">Digital Wallet</span>
            </button>
          </div>
        </div>

        {/* Card Payment Form */}
        {paymentMethod === 'card' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="cardNumber" className="text-sm font-medium text-ocean-600">
                Card Number
              </Label>
              <Input
                id="cardNumber"
                type="text"
                placeholder="1234 5678 9012 3456"
                value={formatCardNumber(cardNumber)}
                onChange={handleCardNumberChange}
                disabled={isProcessing}
                className="h-10"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="cardExpiry" className="text-sm font-medium text-ocean-600">
                  Expiry Date
                </Label>
                <Input
                  id="cardExpiry"
                  type="text"
                  placeholder="MM/YY"
                  value={formatExpiry(cardExpiry)}
                  onChange={handleExpiryChange}
                  disabled={isProcessing}
                  className="h-10"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="cardCvc" className="text-sm font-medium text-ocean-600">
                  CVC
                </Label>
                <Input
                  id="cardCvc"
                  type="text"
                  placeholder="123"
                  value={cardCvc}
                  onChange={handleCvcChange}
                  disabled={isProcessing}
                  className="h-10"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="cardName" className="text-sm font-medium text-ocean-600">
                Cardholder Name
              </Label>
              <Input
                id="cardName"
                type="text"
                placeholder="John Doe"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                disabled={isProcessing}
                className="h-10"
              />
            </div>
          </div>
        )}

        {/* Digital Wallet (Mock) */}
        {paymentMethod === 'digital_wallet' && (
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600 text-center">
              Digital wallet integration coming soon. Please use card payment.
            </p>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <Alert variant="destructive" className="flex items-start space-x-2">
            <AlertCircle className="h-4 w-4 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Payment Error</p>
              <p className="text-sm">{error}</p>
            </div>
          </Alert>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isProcessing}
              className="flex-1"
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            disabled={isProcessing || (paymentMethod === 'digital_wallet')}
            className="flex-1 bg-ocean-600 hover:bg-ocean-700"
          >
            {isProcessing ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Processing...
              </>
            ) : (
              `Pay ${formatAmount(amount, currency)}`
            )}
          </Button>
        </div>

        {/* Security Notice */}
        <p className="text-xs text-gray-500 text-center">
          Your payment information is secure and encrypted
        </p>
      </form>
    </Card>
  );
};
