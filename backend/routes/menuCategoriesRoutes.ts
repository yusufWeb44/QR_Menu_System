// backend/routes/menuCategoriesRoutes.ts
import { Router } from 'express';
import * as menuCategoryController from '../controllers/menuCategoriesController';

const router = Router();

// ال get يعني حناخذ من مكان ما
router.get('/branches/:branch_id/categories', menuCategoryController.getAllCategories);
router.get('/branches/:branch_id/categories/:categoryId', menuCategoryController.getCategoryById);
// ال post مثل ارسال
router.post('/branches/:branch_id/categories', menuCategoryController.createCategory);
// ال put نستخدمها وقت حنضع شي
router.put('/branches/:branch_id/categories/:categoryId', menuCategoryController.updateCategory);
// هي ذاتا للحذف
router.delete('/branches/:branch_id/categories/:categoryId', menuCategoryController.deleteCategory);

export default router;