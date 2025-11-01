// backend/routes/branchAdminRoutes.ts
// ============================================
import express from 'express';
import {
    getAdminsByBranchCont,
    getAdminsBySlugAndBranchIdCont,
    getAdminByIdCont,
    getAdminByEmailCont,
    createAdminCont,
    updateAdminCont,
    deleteAdminCont,
    updateAdminStatusCont,
    renewAdminPasswordCont,
    isPasswordExpiredCont
} from '../controllers/branchAdminController';

const router = express.Router();

// ====================================
// Branch Admins Routes
// ====================================

// Get all admins by branch ID
// GET /api/branch-admins/branch/:branch_id
router.get('/branch/:branch_id', getAdminsByBranchCont);

// Get admins by restaurant slug and branch ID
// GET /api/branch-admins/r/:restaurant_slug/:branch_id
router.get('/r/:restaurant_slug/:branch_id', getAdminsBySlugAndBranchIdCont);

// Get admin by ID
// GET /api/branch-admins/:admin_id
router.get('/:admin_id', getAdminByIdCont);

// Get admin by email
// GET /api/branch-admins/email/:email
router.get('/email/:email', getAdminByEmailCont);

// Check if password is expired
// GET /api/branch-admins/:admin_id/password-expired
router.get('/:admin_id/password-expired', isPasswordExpiredCont);

// Create new admin
// POST /api/branch-admins
router.post('/', createAdminCont);

// Update admin by ID
// PUT /api/branch-admins/:admin_id
router.put('/:admin_id', updateAdminCont);

// Update admin status
// PATCH /api/branch-admins/:admin_id/status
router.patch('/:admin_id/status', updateAdminStatusCont);

// Renew admin password
// PATCH /api/branch-admins/:admin_id/renew-password
router.patch('/:admin_id/renew-password', renewAdminPasswordCont);

// Delete admin by ID
// DELETE /api/branch-admins/:admin_id
router.delete('/:admin_id', deleteAdminCont);

export default router;