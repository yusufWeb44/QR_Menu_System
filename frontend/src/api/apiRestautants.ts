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

// restaurant data interface

export interface RestaurantData {
  restaurant_name: string,
  restaurant_phone: string,
  restaurant_email: string,
  restaurant_description?: string,
}

// get all restaurants

export const getAllRestaurants = async () => {
  const response = await apiClient.get(`/restaurants`);
  return response.data;
}

// get a specific restaurant by ID

export const getRestaurantById = async (restaurant_id: number) => {
  const response = await apiClient.get(`/restaurants/${restaurant_id}`);
  return response.data;
}

// create a new restaurant

export const createRestaurant = async (restaurantData: RestaurantData) => {
  const response = await apiClient.post(`/restaurants`, restaurantData);
  return response.data;
}

// update a restaurant by ID

export const updateRestaurantById = async (restaurant_id: number, restaurantData: Partial<RestaurantData>) => {
  const response = await apiClient.put(`/restaurants/${restaurant_id}`, restaurantData);
  return response.data;
}

// delete a restaurant by ID

export const deleteRestaurantById = async (restaurant_id: number) => {
  const response = await apiClient.delete(`/restaurants/${restaurant_id}`);
  return response.data;
}

// get restaurant basic info by ID

export const getRestaurantBasicInfoById = async (restaurant_id: number) => {
  const response = await apiClient.get(`/restaurants/${restaurant_id}/basic-info`);
  return response.data;
}

// get restaurant by name

export const getRestaurantByName = async (restaurant_name: string) => {
  const response = await apiClient.get(`/restaurants/name/${restaurant_name}`);
  return response.data;
}