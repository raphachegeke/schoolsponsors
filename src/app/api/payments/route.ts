import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyToken, extractTokenFromHeader } from '@/lib/auth';

// Mock payment integration - in real app, this would integrate with Stripe, PayPal, etc.
interface PaymentRequest {
  sponsorshipId: string;
  amount: number;
  paymentMethod: string;
}

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader);
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { sponsorshipId, amount, paymentMethod }: PaymentRequest = await request.json();

    if (!sponsorshipId || !amount || !paymentMethod) {
      return NextResponse.json(
        { error: 'Sponsorship ID, amount, and payment method are required' },
        { status: 400 }
      );
    }

    // Verify sponsorship exists and belongs to user
    const sponsorship = await db.sponsorship.findFirst({
      where: {
        id: sponsorshipId,
        sponsorId: payload.userId,
      },
    });

    if (!sponsorship) {
      return NextResponse.json({ error: 'Sponsorship not found' }, { status: 404 });
    }

    // Mock payment processing
    const paymentResult = await processPayment(amount, paymentMethod);

    if (!paymentResult.success) {
      return NextResponse.json(
        { error: 'Payment failed', details: paymentResult.error },
        { status: 400 }
      );
    }

    // Create transaction record
    const transaction = await db.transaction.create({
      data: {
        sponsorshipId,
        amount,
        paymentMethod,
        transactionId: paymentResult.transactionId,
        status: 'SUCCESS',
        description: `Payment for sponsorship ${sponsorshipId}`,
      },
    });

    // Update sponsorship disbursed amount
    await db.sponsorship.update({
      where: { id: sponsorshipId },
      data: {
        amountDisbursed: {
          increment: amount,
        },
      },
    });

    return NextResponse.json({
      message: 'Payment successful',
      transaction: {
        id: transaction.id,
        amount: transaction.amount,
        status: transaction.status,
        transactionId: transaction.transactionId,
        timestamp: transaction.timestamp,
      },
    });
  } catch (error) {
    console.error('Payment processing error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Mock payment processing function
async function processPayment(amount: number, paymentMethod: string): Promise<{
  success: boolean;
  transactionId?: string;
  error?: string;
}> {
  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock different payment methods
  switch (paymentMethod.toLowerCase()) {
    case 'stripe':
      return {
        success: true,
        transactionId: `stripe_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    case 'paypal':
      return {
        success: true,
        transactionId: `paypal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    case 'm-pesa':
      return {
        success: true,
        transactionId: `mpesa_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    case 'bank_transfer':
      return {
        success: true,
        transactionId: `bank_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    default:
      return {
        success: false,
        error: 'Unsupported payment method',
      };
  }
}