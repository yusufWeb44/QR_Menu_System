// backend/routes/menu_imagesRoutes.ts
// ============================================
import express from 'express';
import {
    getImagesByItemCont,
    getImageByIdCont,
    createImageCont,
    updateImageCont,
    deleteImageCont
} from '../controllers/menuImagesController';

const router = express.Router();

// ====================================
// Menu Images Routes
// ====================================

// Get all images by item ID
// GET /api/menu-images/item/:item_id
router.get('/item/:item_id', getImagesByItemCont);

// Get image by ID
// GET /api/menu-images/:menu_image_id
router.get('/:menu_image_id', getImageByIdCont);

// Create new image
// POST /api/menu-images
router.post('/', createImageCont);

// Update image by ID
// PUT /api/menu-images/:menu_image_id
router.put('/:menu_image_id', updateImageCont);

// Delete image by ID
// DELETE /api/menu-images/:menu_image_id
router.delete('/:menu_image_id', deleteImageCont);

export default router;