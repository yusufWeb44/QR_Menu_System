// backend/routes/menu_itemsRoutes.ts
// ============================================
import express from 'express';
import {
    getAllItemsByCategoryCont,
    getItemByIdCont,
    createItemCont,
    updateItemCont,
    deleteItemCont
} from '../controllers/menuItemsController';

const router = express.Router();

// ====================================
// Menu Items Routes
// ====================================

// Get all items by category ID
// GET /api/menu-items/category/:category_id
router.get('/category/:category_id', getAllItemsByCategoryCont);

// Get item by ID
// GET /api/menu-items/:item_id
router.get('/:item_id', getItemByIdCont);

// Create new item
// POST /api/menu-items
router.post('/', createItemCont);

// Update item by ID
// PUT /api/menu-items/:item_id
router.put('/:item_id', updateItemCont);

// Delete item by ID
// DELETE /api/menu-items/:item_id
router.delete('/:item_id', deleteItemCont);

export default router;