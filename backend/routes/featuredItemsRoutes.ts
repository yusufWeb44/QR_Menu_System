// backend/routes/featuredItemsRoutes.ts
import express from 'express';
import {
    getAllFeaturedItemsCont,
    getFeaturedItemsByBranchIdCont,
    getFeaturedItemByIdCont,
    createFeaturedItemCont,
    deleteFeaturedItemByIdCont,
    deleteFeaturedItemsByBranchIdCont
} from '../controllers/Featured_ItemsController';

const router = express.Router();

// 🟩🟧 Get all Featured Items or create a new one
router.route('/featured-items')
    .get(getAllFeaturedItemsCont)
    .post(createFeaturedItemCont);

// 🟩🟦🟥 Get, delete specific Featured Item by ID
router.route('/featured-items/:featured_id')
    .get(getFeaturedItemByIdCont)
    .delete(deleteFeaturedItemByIdCont);

// 🟩🟦🟨 Get all Featured Items by Branch ID or delete all for that branch
router.route('/branches/:branch_id/featured-items')
    .get(getFeaturedItemsByBranchIdCont)
    .delete(deleteFeaturedItemsByBranchIdCont);

export default router;