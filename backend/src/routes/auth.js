import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import { staffAuth, customerAuth } from '../middleware/auth.js';
import {
  sendOtpSchema,
  verifyOtpSchema,
  staffLoginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '../validators/auth.js';
import {
  sendOtpController,
  verifyOtpController,
  staffLoginController,
  forgotPasswordController,
  resetPasswordController,
  logoutController,
  getMeController,
} from '../controllers/auth.js';

const router = Router();

// ─── Customer OTP Auth ──────────────────────────────────────────────
router.post('/send-otp', validate(sendOtpSchema), sendOtpController);
router.post('/verify-otp', validate(verifyOtpSchema), verifyOtpController);

// ─── Staff Auth ─────────────────────────────────────────────────────
router.post('/staff/login', validate(staffLoginSchema), staffLoginController);
router.post('/staff/forgot-password', validate(forgotPasswordSchema), forgotPasswordController);
router.post('/staff/reset-password', validate(resetPasswordSchema), resetPasswordController);

// ─── Shared ─────────────────────────────────────────────────────────
// Try to identify the user from cookies without blocking unauthenticated requests
const optionalAuth = async (req, _res, next) => {
  // Try staff token
  try {
    await new Promise((resolve, reject) => {
      staffAuth(req, _res, (err) => (err ? reject(err) : resolve()));
    });
    return next();
  } catch { /* not staff */ }
  // Try customer token
  try {
    await new Promise((resolve, reject) => {
      customerAuth(req, _res, (err) => (err ? reject(err) : resolve()));
    });
    return next();
  } catch { /* not customer */ }
  next();
};
router.get('/me', optionalAuth, getMeController);
router.post('/logout', logoutController);

export default router;
