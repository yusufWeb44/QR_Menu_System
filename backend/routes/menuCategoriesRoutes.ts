// backend/routes/menu_categoriesRoutes.ts
// ============================================
import express from 'express';
import {
    getAllCategoriesCont,
    getCategoriesBySlugAndBranchIdCont,
    getCategoryByIdCont,
    createCategoryCont,
    updateCategoryCont,
    deleteCategoryCont
} from '../controllers/menuCategoriesController';

const router = express.Router();

// ====================================
// Menu Categories Routes
// ====================================

// Get all categories by branch ID
// GET /api/menu-categories/branch/:branch_id
router.get('/branch/:branch_id', getAllCategoriesCont);

// Get categories by restaurant slug and branch ID
// GET /api/menu-categories/r/:restaurant_slug/:branch_id
router.get('/r/:restaurant_slug/:branch_id', getCategoriesBySlugAndBranchIdCont);

// Get category by branch ID and category ID
// GET /api/menu-categories/:branch_id/:category_id
router.get('/:branch_id/:category_id', getCategoryByIdCont);

// Create new category
// POST /api/menu-categories
router.post('/', createCategoryCont);

// Update category by branch ID and category ID
// PUT /api/menu-categories/:branch_id/:category_id
router.put('/:branch_id/:category_id', updateCategoryCont);

// Delete category by branch ID and category ID
// DELETE /api/menu-categories/:branch_id/:category_id
router.delete('/:branch_id/:category_id', deleteCategoryCont);

export default router;