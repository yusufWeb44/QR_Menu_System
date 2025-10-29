// backend/routes/restaurantAdminRoutes.ts
import express from 'express';
import {
  getAllAdmins,
  createNewAdmin,
  updateAdminInfo,
  changeAdminStatus,
  deleteAdminCont,
  renewPassword
} from '../controllers/restaurantAdminController';

const router = express.Router();

/**
 * الحصول على جميع admins لـ branch
 * GET /api/branches/:branch_id/admins
 */
router.get('/branches/:branch_id/admins', getAllAdmins);

/**
 * إضافة admin جديد
 * POST /api/admins
 */
router.post('/admins', createNewAdmin);

/**
 * تحديث admin
 * PUT /api/admins/:admin_id
 */
router.put('/admins/:admin_id', updateAdminInfo);

/**
 * تفعيل/تعطيل admin
 * PATCH /api/admins/:admin_id/status
 */
router.patch('/admins/:admin_id/status', changeAdminStatus);

/**
 * تجديد كلمة المرور
 * POST /api/admins/:admin_id/renew-password
 */
router.post('/admins/:admin_id/renew-password', renewPassword);

/**
 * حذف admin
 * DELETE /api/admins/:admin_id
 */
router.delete('/admins/:admin_id', deleteAdminCont);

export default router;