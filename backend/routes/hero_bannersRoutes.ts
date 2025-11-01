// backend/routes/hero_bannersRoutes.ts
// ============================================
import express from 'express';
import {
    getAllRestaurantHeroBannersCont,
    getHeroBannersByRestaurantSlugCont,
    getHeroBannerByIdCont,
    createHeroBannerCont,
    updateHeroBannerByIdCont,
    deleteHeroBannerByIdCont
} from '../controllers/hero_bannersController';

const router = express.Router();

// ====================================
// Hero Banners Routes
// ====================================

// Get hero banners by restaurant slug
// GET /api/hero-banners/slug/:restaurant_slug
router.get('/slug/:restaurant_slug', getHeroBannersByRestaurantSlugCont);

// Get all hero banners by restaurant ID
// GET /api/hero-banners/restaurant/:restaurant_id
router.get('/restaurant/:restaurant_id', getAllRestaurantHeroBannersCont);

// Get hero banner by ID
// GET /api/hero-banners/:banner_id
router.get('/:banner_id', getHeroBannerByIdCont);

// Create new hero banner
// POST /api/hero-banners
router.post('/', createHeroBannerCont);

// Update hero banner by ID
// PUT /api/hero-banners/:restaurant_id/:banner_id
router.put('/:restaurant_id/:banner_id', updateHeroBannerByIdCont);

// Delete hero banner by ID
// DELETE /api/hero-banners/:restaurant_id/:banner_id
router.delete('/:restaurant_id/:banner_id', deleteHeroBannerByIdCont);

export default router;