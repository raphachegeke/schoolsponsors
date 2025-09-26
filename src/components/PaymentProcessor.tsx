'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { CreditCard, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';

interface PaymentProcessorProps {
  sponsorshipId: string;
  amount: number;
  currency?: string;
  onPaymentSuccess?: (transaction: any) => void;
  onPaymentError?: (error: string) => void;
}

export default function PaymentProcessor({
  sponsorshipId,
  amount,
  currency = 'USD',
  onPaymentSuccess,
  onPaymentError,
}: PaymentProcessorProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const paymentMethods = [
    {
      id: 'stripe',
      name: 'Stripe',
      description: 'Pay with credit/debit card',
      icon: '💳',
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Pay with PayPal account',
      icon: '🅿️',
    },
    {
      id: 'm-pesa',
      name: 'M-Pesa',
      description: 'Pay with M-Pesa mobile money',
      icon: '📱',
    },
    {
      id: 'bank_transfer',
      name: 'Bank Transfer',
      description: 'Direct bank transfer',
      icon: '🏦',
    },
  ];

  const handlePayment = async () => {
    if (!selectedPaymentMethod) {
      setErrorMessage('Please select a payment method');
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('processing');
    setErrorMessage('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          sponsorshipId,
          amount,
          paymentMethod: selectedPaymentMethod,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setPaymentStatus('success');
        onPaymentSuccess?.(data.transaction);
      } else {
        setPaymentStatus('error');
        setErrorMessage(data.error || 'Payment failed');
        onPaymentError?.(data.error || 'Payment failed');
      }
    } catch (error) {
      setPaymentStatus('error');
      setErrorMessage('Network error. Please try again.');
      onPaymentError?.('Network error. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetPayment = () => {
    setPaymentStatus('idle');
    setErrorMessage('');
    setSelectedPaymentMethod('');
  };

  if (paymentStatus === 'success') {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-green-700 mb-2">Payment Successful!</h3>
          <p className="text-gray-600 mb-4">
            Your payment of {currency} {amount.toLocaleString()} has been processed successfully.
          </p>
          <Button onClick={resetPayment}>
            Make Another Payment
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <DollarSign className="h-5 w-5" />
          <span>Make a Payment</span>
        </CardTitle>
        <CardDescription>
          Sponsorship ID: {sponsorshipId}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Amount Display */}
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">Amount to Pay</p>
          <p className="text-3xl font-bold text-gray-900">
            {currency} {amount.toLocaleString()}
          </p>
        </div>

        {/* Payment Method Selection */}
        <div>
          <label className="text-sm font-medium mb-3 block">Select Payment Method</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedPaymentMethod === method.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedPaymentMethod(method.id)}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{method.icon}</span>
                  <div>
                    <h4 className="font-medium">{method.name}</h4>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <span className="text-sm text-red-700">{errorMessage}</span>
          </div>
        )}

        {/* Processing Indicator */}
        {paymentStatus === 'processing' && (
          <div className="flex items-center justify-center space-x-2 p-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="text-sm text-gray-600">Processing payment...</span>
          </div>
        )}

        {/* Action Button */}
        <Button
          onClick={handlePayment}
          disabled={!selectedPaymentMethod || isProcessing}
          className="w-full"
          size="lg"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            <>
              <CreditCard className="mr-2 h-4 w-4" />
              Pay {currency} {amount.toLocaleString()}
            </>
          )}
        </Button>

        {/* Security Note */}
        <div className="text-xs text-gray-500 text-center">
          <p>🔒 Your payment information is secure and encrypted.</p>
          <p>This is a sandbox environment for testing purposes.</p>
        </div>
      </CardContent>
    </Card>
  );
}