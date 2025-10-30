// backend/routes/developerRoutes.ts
import express from 'express';
import { loginDeveloper, getDeveloperDashboard } from '../controllers/developerController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();

/**
 * تسجيل الدخول (بدون token)
 */
router.post('/developers/login', loginDeveloper);

/**
 * الـ Dashboard (يتطلب token)
 */
router.get('/developers/dashboard', authMiddleware, getDeveloperDashboard);

export default router;