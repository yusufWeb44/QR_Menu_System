// backend/routes/branchesRoutes.ts
// ============================================
import express from 'express';
import {
    getAllBranchesByRestaurantIdCount,
    getAllBranchesByRestaurantSlugCont,
    getBranchContById,
    getBranchBySlugAndIdCont,
    verifyBranchCont,
    getBranchContByName,
    createBranchCont,
    deleteBranchContById,
    updateBranchPhoneContById,
    updateBranchNameContById,
    updateBranchAddressContById,
    updateBranchWorkDaysContById
} from '../controllers/branchesController';

const router = express.Router();

// ====================================
// Branches Routes
// ====================================

// Get branch by restaurant slug and branch ID (Most specific - should be first)
// GET /api/branches/r/:restaurant_slug/:branch_id
router.get('/r/:restaurant_slug/:branch_id', getBranchBySlugAndIdCont);

// Verify branch belongs to restaurant
// GET /api/branches/r/:restaurant_slug/:branch_id/verify
router.get('/r/:restaurant_slug/:branch_id/verify', verifyBranchCont);

// Get all branches by restaurant slug
// GET /api/branches/slug/:restaurant_slug
router.get('/slug/:restaurant_slug', getAllBranchesByRestaurantSlugCont);

// Get all branches by restaurant ID
// GET /api/branches/restaurant/:restaurant_id
router.get('/restaurant/:restaurant_id', getAllBranchesByRestaurantIdCount);

// Get branch by name
// GET /api/branches/name/:branch_name
router.get('/name/:branch_name', getBranchContByName);

// Get branch by ID
// GET /api/branches/:branch_id
router.get('/:branch_id', getBranchContById);

// Create new branch
// POST /api/branches
router.post('/', createBranchCont);

// Update branch name
// PATCH /api/branches/:branch_id/name
router.patch('/:branch_id/name', updateBranchNameContById);

// Update branch address
// PATCH /api/branches/:branch_id/address
router.patch('/:branch_id/address', updateBranchAddressContById);

// Update branch phone
// PATCH /api/branches/:branch_id/phone
router.patch('/:branch_id/phone', updateBranchPhoneContById);

// Update branch work days
// PATCH /api/branches/:branch_id/work-days
router.patch('/:branch_id/work-days', updateBranchWorkDaysContById);

// Delete branch by ID
// DELETE /api/branches/:branch_id
router.delete('/:branch_id', deleteBranchContById);

export default router;