// api/apiMenuItems.ts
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

// get all menu items for a specific category

export const getAllItemsByCategory = async (category_id: number) => {
  const response = await apiClient.get(`/categories/${category_id}/items`);
  return response.data;
}

// get a specific menu item by ID

export const getItemById = async (item_id: number) => {
  const response = await apiClient.get(`/items/${item_id}`);
  return response.data;
}

// menu item data interface

export interface MenuItemData {
        category_id: number,
        item_name: string,
        item_description: string,
        item_price: number,
        image_url?: string,
}

// create a new menu item

export const createItem = async (menuItemData: MenuItemData) => {
  const response = await apiClient.post(`/items`, menuItemData);
  return response.data;
}

// update a menu item by ID

export const updateItemById = async (item_id: number, menuItemData: Partial<MenuItemData>) => {
  const response = await apiClient.put(`/items/${item_id}`, menuItemData);
  return response.data;
}

// delete a menu item by ID

export const deleteItemById = async (item_id: number) => {
  const response = await apiClient.delete(`/items/${item_id}`);
  return response.data;
}
