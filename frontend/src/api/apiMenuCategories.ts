// api/apiMenuCategories.ts
import axios from 'axios';

// Base URL for the API
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

//  Create axios setup
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});


// category data interface
export interface CategoryData {
  branch_id: number,
  category_name: string,
  category_image?: string,
}

// get all categories for a specific branch
export const getAllCategories = async (branch_id: number) => {
  const response = await apiClient.get(`/branches/${branch_id}/categories`);
  return response.data;
}

// get a specific category by ID
export const getCategoryById = async (branch_id: number, categoryId: number) => {
  const response = await apiClient.get(`/branches/${branch_id}/categories/${categoryId}`);
  return response.data;
}

// create a new category

export const createCategory = async (categoryData: CategoryData) => {
  const response = await apiClient.post(`/branches/${categoryData.branch_id}/categories`, categoryData);
  return response.data;
}

// update a category by ID

export const updateCategory = async (branch_id: number, categoryId: number, categoryData: Partial<CategoryData>) => {
  const response = await apiClient.put(`/branches/${branch_id}/categories/${categoryId}`, categoryData);
  return response.data;
}

// delete a category by ID

export const deleteCategory = async (branch_id: number, categoryId: number) => {
  const response = await apiClient.delete(`/branches/${branch_id}/categories/${categoryId}`);
  return response.data;
}