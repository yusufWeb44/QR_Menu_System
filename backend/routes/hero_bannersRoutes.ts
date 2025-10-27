// backend/routes/hero_BannersRoutes.ts
import express from 'express';
import {
  getAllRestaurantHeroBannersCont,
  getHeroBannerByIdCont,
  createHeroBannerCont,
  updateHeroBannerByIdCont,
  deleteHeroBannerByIdCont,
} from '../controllers/hero_bannersController';

const router = express.Router();

// 🟩🟧 Get all or create hero banner
router.route('/restaurants/:restaurant_id/hero-banners')
  .get(getAllRestaurantHeroBannersCont)
  .post(createHeroBannerCont);

// 🟩🟦🟥 Get, update, or delete specific hero banner
router.route('/restaurants/:restaurant_id/hero-banners/:banner_id')
  .get(getHeroBannerByIdCont)
  .put(updateHeroBannerByIdCont)
  .delete(deleteHeroBannerByIdCont);

export default router;