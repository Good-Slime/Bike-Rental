import { prisma } from '../lib/prisma.js';

/**
 * Generate a human-readable booking code: SR-YYYYMMDD-NNN
 * NNN is a daily sequence number, padded to 3 digits.
 */
export async function generateBookingCode() {
  const today = new Date();
  
  // Use local Indian time logically for the date string: YYYYMMDD
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const dateStr = `${yyyy}${mm}${dd}`;

  // Find the latest booking code that starts with today's date string
  const lastBooking = await prisma.booking.findFirst({
    where: { bookingCode: { startsWith: `SR-${dateStr}-` } },
    orderBy: { bookingCode: 'desc' },
  });

  let sequence = 1;
  if (lastBooking) {
    const lastNum = parseInt(lastBooking.bookingCode.split('-')[2], 10);
    if (!isNaN(lastNum)) {
      sequence = lastNum + 1;
    }
  }

  const paddedSequence = String(sequence).padStart(3, '0');
  return `SR-${dateStr}-${paddedSequence}`;
}
