// api/branchesApi.ts
import axios from 'axios';

// Base URL for the API
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios setup
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Branch data interface
export interface BranchData {
  restaurant_id: number;
  branch_name: string;
  branch_address: string;
  branch_phone: string;
  password: string;
}

// API functions

// 🟩 Get all branches belonging to a specific restaurant
const getAllBranchesByRestaurantId = async (restaurantId: number) => {
  const response = await apiClient.get(`/restaurants/${restaurantId}/branches`);
  return response.data;
};

// 🟩 Get a branch by ID
const getBranchById = async (branchId: number) => {
  const response = await apiClient.get(`/branches/${branchId}`);
  return response.data;
};

// 🟩 Get a branch by name
const getBranchByName = async (branchName: string) => {
  const response = await apiClient.get(`/branches/name/${branchName}`);
  return response.data;
};

// 🟨 Create a new branch
const createBranch = async (branchData: BranchData) => {
  const response = await apiClient.post(`/branches`, branchData);
  return response.data;
};

// 🟥 Delete a branch by ID
const deleteBranchById = async (branchId: number) => {
  const response = await apiClient.delete(`/branches/${branchId}`);
  return response.data;
};

// branch details interface
interface UpdateBranchFields {
  password?: string;
  branch_phone?: string;
  branch_name?: string;
  branch_address?: string;
}

// 🟦 Update branch details
const updateBranch = async (branchId: number, fields: UpdateBranchFields) => {
  if (fields.password) {
    const response = await apiClient.put(`/branches/${branchId}/password`, { newPassword: fields.password });
    return response.data;
  }
  if (fields.branch_phone) {
    const response = await apiClient.put(`/branches/${branchId}/phone`, { newPhone: fields.branch_phone });
    return response.data;
  }
  if (fields.branch_name) {
    const response = await apiClient.put(`/branches/${branchId}/name`, { newName: fields.branch_name });
    return response.data;
  }
  if (fields.branch_address) {
    const response = await apiClient.put(`/branches/${branchId}/address`, { newAddress: fields.branch_address });
    return response.data;
  }
  throw new Error('No valid field provided for update');
};

// exporting the functions
export {
  getAllBranchesByRestaurantId,
  getBranchById,
  getBranchByName,
  createBranch,
  deleteBranchById,
  updateBranch
};