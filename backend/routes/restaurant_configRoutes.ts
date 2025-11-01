// backend/routes/restaurantConfigRoutes.ts
// ============================================
import express from 'express';
import {
    getAllConfigsByRestaurantIdCont,
    getConfigByRestaurantSlugCont,
    updateConfigByIdCont,
    createConfigCont
} from '../controllers/restaurant_configController';

const router = express.Router();

// ====================================
// Restaurant Configuration Routes
// ====================================

// Get all configurations by restaurant ID
// GET /api/restaurant-config/restaurant/:restaurant_id
router.get('/restaurant/:restaurant_id', getAllConfigsByRestaurantIdCont);

// Get configuration by restaurant slug
// GET /api/restaurant-config/slug/:restaurant_slug
router.get('/slug/:restaurant_slug', getConfigByRestaurantSlugCont);

// Create configuration for restaurant
// POST /api/restaurant-config/:restaurant_id
router.post('/:restaurant_id', createConfigCont);

// Update configuration by restaurant ID
// PUT /api/restaurant-config/:restaurant_id
router.put('/:restaurant_id', updateConfigByIdCont);

export default router;