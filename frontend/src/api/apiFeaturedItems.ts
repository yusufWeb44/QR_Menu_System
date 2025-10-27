// api/apiFeaturedItems.ts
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

// ============================
// Get all Featured Items
// GET /featured-items
// ============================
export const getAllFeaturedItems = async () => {
  const response = await apiClient.get('/featured-items');
  return response.data;
}

// ============================
// Get all Featured Items by Branch ID
// GET /branches/:branch_id/featured-items
// ============================
export const getFeaturedItemsByBranch = async (branch_id: number) => {
  const response = await apiClient.get(`/branches/${branch_id}/featured-items`);
  return response.data;
}

// ============================
// Get a specific Featured Item by ID
// GET /featured-items/:featured_id
// ============================
export const getFeaturedItemById = async (featured_id: number) => {
  const response = await apiClient.get(`/featured-items/${featured_id}`);
  return response.data;
}

// ============================
// Featured Item data interface
// ============================
export interface FeaturedItemData {
  branch_id: number;
  item_id: number;
}

// ============================
// Create a new Featured Item
// POST /featured-items
// ============================
export const createFeaturedItem = async (data: FeaturedItemData) => {
  const response = await apiClient.post('/featured-items', data);
  return response.data;
}

// ============================
// Delete a Featured Item by ID
// DELETE /featured-items/:featured_id
// ============================
export const deleteFeaturedItemById = async (featured_id: number) => {
  const response = await apiClient.delete(`/featured-items/${featured_id}`);
  return response.data;
}

// ============================
// Delete all Featured Items by Branch ID
// DELETE /branches/:branch_id/featured-items
// ============================
export const deleteFeaturedItemsByBranch = async (branch_id: number) => {
  const response = await apiClient.delete(`/branches/${branch_id}/featured-items`);
  return response.data;
}