// backend/routes/restaurantsRoutes.ts
// ============================================
import express from 'express';
import {
    getAllRestaurantsCont,
    getRestaurantContById,
    getRestaurantContByName,
    getRestaurantContBySlug,
    getRestaurantWithConfigContBySlug,
    getRestaurantBasicInfoCont,
    createRestaurantCont,
    deleteRestaurantContById,
    updateRestaurantContById
} from '../controllers/restaurantsController';

const router = express.Router();

// ====================================
// Restaurants Routes
// ====================================

// Get all restaurants
// GET /api/restaurants
router.get('/', getAllRestaurantsCont);

// Get restaurant by slug (with config)
// GET /api/restaurants/slug/:restaurant_slug/config
router.get('/slug/:restaurant_slug/config', getRestaurantWithConfigContBySlug);

// Get restaurant by slug
// GET /api/restaurants/slug/:restaurant_slug
router.get('/slug/:restaurant_slug', getRestaurantContBySlug);

// Get restaurant by name
// GET /api/restaurants/name/:restaurant_name
router.get('/name/:restaurant_name', getRestaurantContByName);

// Get restaurant basic info by ID
// GET /api/restaurants/:restaurant_id/basic
router.get('/:restaurant_id/basic', getRestaurantBasicInfoCont);

// Get restaurant by ID
// GET /api/restaurants/:restaurant_id
router.get('/:restaurant_id', getRestaurantContById);

// Create new restaurant
// POST /api/restaurants
router.post('/', createRestaurantCont);

// Update restaurant by ID
// PUT /api/restaurants/:restaurant_id
router.put('/:restaurant_id', updateRestaurantContById);

// Delete restaurant by ID
// DELETE /api/restaurants/:restaurant_id
router.delete('/:restaurant_id', deleteRestaurantContById);

export default router;