import cron from 'node-cron';
import { sendPendingNotifications } from '../services/notification.js';
import { expirePendingPayments } from '../services/payment.js';

/**
 * Job Scheduler
 * 
 * Runs periodic tasks using node-cron:
 * - Every minute: check for and send pending notifications (return reminders, late warnings)
 */
export function startScheduler() {
  // Send pending notifications every minute
  cron.schedule('* * * * *', async () => {
    try {
      const result = await sendPendingNotifications();
      if (result.sent > 0) {
        console.log(`📬 Sent ${result.sent}/${result.processed} pending notifications`);
      }
      
      const paymentCleanup = await expirePendingPayments();
      if (paymentCleanup.processed > 0) {
        console.log(`💰 Cancelled ${paymentCleanup.processed} timed-out pending payments/bookings.`);
      }
    } catch (error) {
      console.error('❌ Scheduler error:', error.message);
    }
  });

  console.log('⏰ Scheduler started — checking notifications and payments every minute');
}
