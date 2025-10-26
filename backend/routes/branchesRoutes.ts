// backend/routes/branchesRoutes.ts
import express from 'express';
import {
  getAllBranchesByRestaurantIdCount,
  getBranchContById,
  getBranchContByName,
  createBranchCont,
  deleteBranchContById,
  updateBranchPasswordContById,
  updateBranchPhoneContById,
  updateBranchNameContById,
  updateBranchAddressContById
} from '../controllers/branchesController';

const router = express.Router();

// 🟩 Get all branches belonging to a specific restaurant
// Example: GET /restaurants/5/branches
router.get('/restaurants/:restaurant_id/branches', getAllBranchesByRestaurantIdCount);

// 🟩 Get a branch by ID
// Example: GET /branches/3
router.get('/branches/:branch_id', getBranchContById);

// 🟩 Get a branch by name
// Example: GET /branches/name/JeddahMain
router.get('/branches/name/:branch_name', getBranchContByName);

// 🟨 Create a new branch
// Example: POST /branches
router.post('/branches', createBranchCont);

// 🟥 Delete a branch by ID
// Example: DELETE /branches/3
router.delete('/branches/:branch_id', deleteBranchContById);

// 🟦 Update branch password
// Example: PUT /branches/3/password
router.put('/branches/:branch_id/password', updateBranchPasswordContById);

// 🟦 Update branch phone
// Example: PUT /branches/3/phone
router.put('/branches/:branch_id/phone', updateBranchPhoneContById);

// 🟦 Update branch name
// Example: PUT /branches/3/name
router.put('/branches/:branch_id/name', updateBranchNameContById);

// 🟦 Update branch address
// Example: PUT /branches/3/address
router.put('/branches/:branch_id/address', updateBranchAddressContById);

export default router;