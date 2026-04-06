import { stripe } from '../lib/stripe.js';
import { prisma } from '../lib/prisma.js';
import { config } from '../config/index.js';
import { AppError } from '../utils/errors.js';
import { getDurationLabel } from '../utils/dateHelpers.js';

/**
 * Payment Service
 * 
 * Handles Stripe Checkout session creation and webhook processing.
 */

/**
 * Create a Stripe Checkout session for a booking.
 * Returns the session URL for frontend redirect.
 */
export async function createCheckoutSession(bookingId) {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { bill: true, bike: true, customer: true },
  });

  if (!booking) throw new AppError('Booking not found.', 404);
  if (booking.status !== 'PENDING_PAYMENT') {
    throw new AppError('This booking has already been paid or cancelled.', 400);
  }
  if (!booking.bill) throw new AppError('Bill not found.', 500);

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    customer_email: undefined, // Customers use phone, not email
    line_items: [
      {
        price_data: {
          currency: 'inr',
          product_data: {
            name: `${booking.bike.name} — ${getDurationLabel(booking.durationType)}`,
            description: `Booking: ${booking.bookingCode}`,
          },
          unit_amount: booking.bill.rentalAmount * 100, // Stripe uses paise
        },
        quantity: 1,
      },
      ...(booking.bill.helmetCharges > 0
        ? [{
            price_data: {
              currency: 'inr',
              product_data: {
                name: `Helmet (×${booking.helmetsRequested})`,
              },
              unit_amount: booking.bill.helmetCharges * 100,
            },
            quantity: 1,
          }]
        : []),
      {
        price_data: {
          currency: 'inr',
          product_data: {
            name: 'Caution Deposit (Refundable)',
            description: 'Returned on safe return of vehicle',
          },
          unit_amount: booking.bill.cautionDeposit * 100,
        },
        quantity: 1,
      },
    ],
    metadata: {
      bookingId: booking.id,
      billId: booking.bill.id,
      customerId: booking.customerId,
    },
    success_url: `${config.stripeSuccessUrl}?booking=${booking.bookingCode}`,
    cancel_url: `${config.stripeCancelUrl}?booking=${booking.bookingCode}`,
  });

  // Store the session ID on a pending payment record
  await prisma.payment.create({
    data: {
      billId: booking.bill.id,
      customerId: booking.customerId,
      type: 'BOOKING_PAYMENT',
      amount: booking.bill.subtotal,
      status: 'PENDING',
      method: 'STRIPE',
      stripeSessionId: session.id,
    },
  });

  return { url: session.url, sessionId: session.id };
}

/**
 * Handle Stripe webhook event for successful payment.
 * Transitions booking from PENDING_PAYMENT → CONFIRMED.
 */
export async function handlePaymentSuccess(session) {
  const { bookingId, billId, customerId } = session.metadata;

  await prisma.$transaction([
    // Update booking status
    prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'CONFIRMED' },
    }),
    // Update payment record
    prisma.payment.updateMany({
      where: {
        billId,
        stripeSessionId: session.id,
      },
      data: {
        status: 'COMPLETED',
        stripePaymentIntent: session.payment_intent,
      },
    }),
  ]);

  return { bookingId, status: 'CONFIRMED' };
}

/**
 * Cron job handler: Fail pending payments older than 10 minutes.
 * Also cancels the associated booking to free up bike availability.
 */
export async function expirePendingPayments() {
  const tenMinsAgo = new Date(Date.now() - 10 * 60 * 1000);

  const pendingPayments = await prisma.payment.findMany({
    where: {
      status: 'PENDING',
      type: 'BOOKING_PAYMENT',
      createdAt: { lt: tenMinsAgo },
    },
    include: { bill: true },
  });

  let processed = 0;

  for (const payment of pendingPayments) {
    await prisma.$transaction([
      prisma.payment.update({
        where: { id: payment.id },
        data: { status: 'FAILED' },
      }),
      prisma.booking.updateMany({
        where: { 
          id: payment.bill.bookingId,
          status: 'PENDING_PAYMENT' 
        },
        data: { status: 'CANCELLED' },
      }),
      prisma.auditLog.create({
        data: {
          action: 'BOOKING_AUTO_CANCELLED',
          entityType: 'BOOKING',
          entityId: payment.bill.bookingId,
          details: { reason: 'Payment timeout (10 mins exceeded)' },
        },
      }),
    ]);
    processed++;
  }

  return { processed };
}
