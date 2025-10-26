// backend/routes/hero_BannersRoutes.ts
import express from 'express';
import {
 getAllRestaurantHeroBannersCont,
 getHeroBannerByIdCont,
 createHeroBannerCont,
 updateHeroBannerByIdCont,
 deleteHeroBannerByIdCont
} from '../controllers/hero_bannersController';

const router = express.Router();

// 🟩 Get all hero banners for a specific restaurant
// Example: GET /restaurants/:restaurant_id/hero-banners
router.get('/restaurants/:restaurant_id/hero-banners', getAllRestaurantHeroBannersCont);

// 🟩 Get a specific hero banner by ID
// Example: GET /restaurants/:restaurant_id/hero-banners/:banner_id
router.get('/restaurants/:restaurant_id/hero-banners/:banner_id', getHeroBannerByIdCont);

// 🟧 Create a new hero banner
// Example: POST /restaurants/:restaurant_id/hero-banners
router.post('/restaurants/:restaurant_id/hero-banners', createHeroBannerCont);

// 🟦 Update a hero banner by ID
// Example: PUT /restaurants/:restaurant_id/hero-banners/:banner_id
router.put('/restaurants/:restaurant_id/hero-banners/:banner_id', updateHeroBannerByIdCont);

// 🟥 Delete a hero banner by ID
// Example: DELETE /restaurants/:restaurant_id/hero-banners/:banner_id
router.delete('/restaurants/:restaurant_id/hero-banners/:banner_id', deleteHeroBannerByIdCont);

export default router;
