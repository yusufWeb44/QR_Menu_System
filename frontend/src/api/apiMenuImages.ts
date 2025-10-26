// api/apiMenuImages.ts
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

// get all images for a specific menu item

export const getImagesByItem = async (item_id: number) => {
  const response = await apiClient.get(`/items/${item_id}/images`);
  return response.data;
}

// get a specific image by ID

export const getImageById = async (menu_image_id: number) => {
  const response = await apiClient.get(`/images/${menu_image_id}`);
  return response.data;
}

// menu image data interface

export interface MenuImageData {
  item_id: number,
  image_url: string,
  is_main?: boolean,
}

// create a new menu image

export const createMenuImage = async (menuImageData: MenuImageData) => {
  const response = await apiClient.post(`/images`, menuImageData);
  return response.data;
}

// update a menu image by ID

export const updateMenuImageById = async (menu_image_id: number, menuImageData: Partial<MenuImageData>) => {
  const response = await apiClient.put(`/images/${menu_image_id}`, menuImageData);
  return response.data;
}

// delete a menu image by ID

export const deleteMenuImageById = async (menu_image_id: number) => {
  const response = await apiClient.delete(`/images/${menu_image_id}`);
  return response.data;
}