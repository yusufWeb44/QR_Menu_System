// api/apiHero_banners.ts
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

// 🟩 get all hero banners for a specific restaurant

export const getAllRestaurantHeroBanners = async (restaurant_id: number) => {
  const response = await apiClient.get(`/restaurants/${restaurant_id}/hero-banners`);
  return response.data;
}

// 🟩 get a specific hero banner by ID

export const getHeroBannerById = async (restaurant_id: number, banner_id: number) => {
  const response = await apiClient.get(`/restaurants/${restaurant_id}/hero-banners/${banner_id}`);
  return response.data;
}

// hero banner data interface

export interface HeroBannerData {
  restaurant_id: number,
  banner_image_url: string,
  description: string,
  title: string,
  display_order: number,
}

// 🟧 create a new hero banner

export const createHeroBanner = async (heroBannerData: HeroBannerData) => {
  const response = await apiClient.post(`/restaurants/${heroBannerData.restaurant_id}/hero-banners`, heroBannerData);
  return response.data;
}

// 🟦 update a hero banner by ID

export const updateHeroBannerById = async (restaurant_id: number, banner_id: number, heroBannerData: Partial<HeroBannerData>) => {
  const response = await apiClient.put(`/restaurants/${restaurant_id}/hero-banners/${banner_id}`, heroBannerData);
  return response.data;
}

// 🟥 delete a hero banner by ID

export const deleteHeroBannerById = async (restaurant_id: number, banner_id: number) => {
  const response = await apiClient.delete(`/restaurants/${restaurant_id}/hero-banners/${banner_id}`);
  return response.data;
}