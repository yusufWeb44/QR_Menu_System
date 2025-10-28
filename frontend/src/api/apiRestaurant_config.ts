// api/apiRestaurant_config.ts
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

// get restaurant configuration by restaurant ID

export const getRestaurantConfigById = async (restaurant_id: number) => {
  const response = await apiClient.get(`/restaurants/${restaurant_id}/config`);
  return response.data;
}

// restaurant configuration data interface

export interface RestaurantConfigData {
  restaurant_id: number,
  background_color: string,
  background_image: string,
  restaurant_logo: string,
}

// update restaurant configuration by restaurant ID

export const updateRestaurantConfigById = async (restaurant_id: number, configData: RestaurantConfigData) => {
  const response = await apiClient.put(`/restaurants/${restaurant_id}/config`, configData);
  return response.data;
}