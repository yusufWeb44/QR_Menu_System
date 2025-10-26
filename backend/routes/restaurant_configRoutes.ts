// backend/routes/restaurant_configRoutes.ts
import express from 'express';
import {
  getRestaurantConfigContById,
  updateRestaurantConfigContById
} from '../controllers/restaurant_configController';

const router = express.Router();

// 🟩 Get all restaurant configurations by Restaurant ID
// Example: GET /restaurants/:restaurant_id/config
router.get('/restaurants/:restaurant_id/config', getRestaurantConfigContById);

// 🟩 Update restaurant configuration by Restaurant ID
// Example: PUT /restaurants/:restaurant_id/config
router.put('/restaurants/:restaurant_id/config', updateRestaurantConfigContById);

export default router;
