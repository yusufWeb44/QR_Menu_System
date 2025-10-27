// backend/routes/restaurantsRoutes.ts
import express from 'express';
import {
  getAllRestaurantsCont,
  getRestaurantContById,
  getRestaurantContByName,
  createRestaurantCont,
  deleteRestaurantContById,
  updateRestaurantContById,
  getRestaurantBasicInfoCont,
} from '../controllers/restaurantsController';

const router = express.Router();

// 🟩🟨 Get all restaurants or create new one
// Example: GET /restaurants?name=Albaik (search by name)
// Example: POST /restaurants
router.route('/restaurants')
  .get(getAllRestaurantsCont)
  .post(createRestaurantCont);

// 🟩 Get restaurant by name (MUST come before :restaurant_id)
// Example: GET /restaurants/name/Albaik
router.get('/restaurants/name/:restaurant_name', getRestaurantContByName);

// 🟩 Get basic info (MUST come before :restaurant_id)
// Example: GET /restaurants/3/basic-info
router.get('/restaurants/:restaurant_id/basic-info', getRestaurantBasicInfoCont);

// 🟩🟦🟥 Get, update, or delete restaurant by ID
// Example: GET /restaurants/3
router.route('/restaurants/:restaurant_id')
  .get(getRestaurantContById)
  .put(updateRestaurantContById)
  .delete(deleteRestaurantContById);

export default router;