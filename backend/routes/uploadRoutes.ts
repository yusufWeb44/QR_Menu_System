// backend/routes/uploadRoutes.ts
import express from 'express';
import { uploadRestaurantLogo, deleteRestaurantLogo, upload } from '../controllers/uploadController';

const router = express.Router();

// رفع صورة المطعم
router.post('/restaurant-logo', upload.single('image'), uploadRestaurantLogo);

// حذف صورة المطعم
router.delete('/restaurant-logo/:filename', deleteRestaurantLogo);

export default router;
