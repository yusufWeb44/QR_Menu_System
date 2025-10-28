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
router.get('/restaurants/:restaurant_id/branches', getAllBranchesByRestaurantIdCount);

// 🟩 Get branch by name (MUST come before :branch_id route)
router.get('/branches/name/:branch_name', getBranchContByName);

// 🟩 Get a branch by ID
router.get('/branches/:branch_id', getBranchContById);

// 🟨 Create a new branch
router.post('/branches', createBranchCont);

// 🟥 Delete a branch by ID
router.delete('/branches/:branch_id', deleteBranchContById);

// 🟦 Update branch fields
router.put('/branches/:branch_id/password', updateBranchPasswordContById);
router.put('/branches/:branch_id/phone', updateBranchPhoneContById);
router.put('/branches/:branch_id/name', updateBranchNameContById);
router.put('/branches/:branch_id/address', updateBranchAddressContById);

export default router;