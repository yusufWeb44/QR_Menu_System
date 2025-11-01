// backend/routes/featured_itemsRoutes.ts
// ============================================
import express from 'express';
import {
    getAllFeaturedItemsCont,
    getFeaturedItemsByBranchIdCont,
    getFeaturedItemsBySlugAndBranchIdCont,
    getFeaturedItemByIdCont,
    createFeaturedItemCont,
    deleteFeaturedItemByIdCont,
    deleteFeaturedItemsByBranchIdCont
} from '../controllers/featured_ItemsController';

const router = express.Router();

// ====================================
// Featured Items Routes
// ====================================

// Get all featured items
// GET /api/featured-items
router.get('/', getAllFeaturedItemsCont);

// Get featured items by restaurant slug and branch ID
// GET /api/featured-items/r/:restaurant_slug/:branch_id
router.get('/r/:restaurant_slug/:branch_id', getFeaturedItemsBySlugAndBranchIdCont);

// Get featured items by branch ID
// GET /api/featured-items/branch/:branch_id
router.get('/branch/:branch_id', getFeaturedItemsByBranchIdCont);

// Get featured item by ID
// GET /api/featured-items/:featured_id
router.get('/:featured_id', getFeaturedItemByIdCont);

// Create new featured item
// POST /api/featured-items
router.post('/', createFeaturedItemCont);

// Delete featured item by ID
// DELETE /api/featured-items/:featured_id
router.delete('/:featured_id', deleteFeaturedItemByIdCont);

// Delete all featured items by branch ID
// DELETE /api/featured-items/branch/:branch_id
router.delete('/branch/:branch_id', deleteFeaturedItemsByBranchIdCont);

export default router;