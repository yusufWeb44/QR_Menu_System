// backend/routes/restaurant_configRoutes.ts
import express from 'express';
import {
  getRestaurantConfigContById,
  updateRestaurantConfigContById,
} from '../controllers/restaurant_configController';

const router = express.Router();

// 🟩🟦🟨 Get, update, or create restaurant configuration
// Example: GET    /restaurants/3/config
// Example: PUT    /restaurants/3/config (full update)
// Example: PATCH  /restaurants/3/config (partial update)
router.route('/restaurants/:restaurant_id/config')
  .get(getRestaurantConfigContById)
  .put(updateRestaurantConfigContById)
  .patch(updateRestaurantConfigContById);
export default router;