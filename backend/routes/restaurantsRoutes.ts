// backend/routes/restaurantsRoutes.ts
import express from 'express';
import {
  getAllRestaurantsCont,
  getRestaurantContById,
  getRestaurantContByName,
  createRestaurantCont,
  deleteRestaurantContById,
  updateRestaurantContById,
  getRestaurantBasicInfoCont
} from '../controllers/restaurantsController';

const router = express.Router();

// 🟩 Get all restaurants
// Example: GET /restaurants
router.get('/restaurants', getAllRestaurantsCont);

// 🟩 Get a restaurant by ID
// Example: GET /restaurants/3
router.get('/restaurants/:restaurant_id', getRestaurantContById);

// 🟩 Get basic info for a restaurant by ID
// Example: GET /restaurants/3/basic-info
router.get('/restaurants/:restaurant_id/basic-info', getRestaurantBasicInfoCont);

// 🟩 Get a restaurant by Name
// Example: GET /restaurants/name/Albaik
router.get('/restaurants/name/:restaurant_name', getRestaurantContByName);

// 🟨 Create a new restaurant
// Example: POST /restaurants
router.post('/restaurants', createRestaurantCont);

// 🟦 Update a restaurant by ID
// Example: PUT /restaurants/3
router.put('/restaurants/:restaurant_id', updateRestaurantContById);

// 🟥 Delete a restaurant by ID
// Example: DELETE /restaurants/3
router.delete('/restaurants/:restaurant_id', deleteRestaurantContById);

export default router;