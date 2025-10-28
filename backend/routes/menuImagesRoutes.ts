// backend/routes/menuImagesRoutes.ts
import { Router } from 'express';
import * as menuImageController from '../controllers/menuImagesController';

const router = Router();

router.get('/items/:item_id/images', menuImageController.getImagesByItem);

router.get('/images/:menu_image_id', menuImageController.getImageById);

router.post('/images', menuImageController.createImage);

router.put('/images/:menu_image_id', menuImageController.updateImage);

router.delete('/images/:menu_image_id', menuImageController.deleteImage);

export default router;