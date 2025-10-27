// backend/routes/menuCategoriesRoutes.ts
import { Router } from 'express';
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/menuCategoriesController';

const router = Router();

// 🟩🟨 Get all categories or create a new one
router.route('/branches/:branch_id/categories')
  .get(getAllCategories)
  .post(createCategory);

// 🟩🟦🟥 Get, update, or delete a specific category
router.route('/branches/:branch_id/categories/:category_id')
  .get(getCategoryById)
  .put(updateCategory)
  .delete(deleteCategory);

export default router;