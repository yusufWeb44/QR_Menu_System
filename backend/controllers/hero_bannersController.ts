// backend/controllers/hero_bannersController.ts
import { Request, Response } from 'express';
import {
        getAllRestaurantHeroBanners,
        getHeroBannerById,
        createHeroBanner,
        updateHeroBannerById,
        deleteHeroBannerById
} from '../models/hero_bannersModel';

// Function to get all Hero Banners for a Restaurant

async function getAllRestaurantHeroBannersCont(req: Request, res: Response) {
        try {
                const restaurant_id = parseInt(req.params.restaurant_id);
                const banners = await getAllRestaurantHeroBanners(restaurant_id);
                if(banners){
                        res.status(200).json(banners);
                }
                else{
                        res.status(404).json({ message: 'No Hero Banners found for this restaurant' });
                }
        } catch (error) {
                console.error('Error fetching Hero Banners:', error);
                res.status(500).json({ message: 'Error fetching Hero Banners' });
        }
}

// Function to get a Hero Banner by ID

async function getHeroBannerByIdCont(req: Request, res: Response) {
        try {
                const banner_id = parseInt(req.params.banner_id);
                const banner = await getHeroBannerById(banner_id);
                if(banner){
                        res.status(200).json(banner);
                }
                else{
                        res.status(404).json({ message: 'Hero Banner not found' });
                }
        } catch (error) {
                console.error('Error fetching Hero Banner:', error);
                res.status(500).json({ message: 'Error fetching Hero Banner' });
        }
}

// Function to create a new Hero Banner

async function createHeroBannerCont(req: Request, res: Response) {
        try {
                const { restaurant_id, banner_image_url, description, title, display_order } = req.body;
                const result = await createHeroBanner({ restaurant_id, banner_image_url, description, title, display_order });
                if(result){
                        res.status(201).json({ message: 'Hero Banner created successfully' });
                }
                else{
                        res.status(400).json({ message: 'Failed to create Hero Banner' });
                }
        } catch (error) {
                console.error('Error creating Hero Banner:', error);
                res.status(500).json({ message: 'Error creating Hero Banner' });
        }
}

// Function to update a Hero Banner by ID

async function updateHeroBannerByIdCont(req: Request, res: Response) {
        try {
                const banner_id = parseInt(req.params.banner_id);
                const restaurant_id = parseInt(req.params.restaurant_id);
                const {banner_image_url, description, title, display_order } = req.body;
                const result = await updateHeroBannerById(banner_id,restaurant_id, { banner_image_url, description, title, display_order });
                if(result){
                        res.status(200).json({ message: 'Hero Banner updated successfully' });
                }
                else{
                        res.status(404).json({ message: 'Hero Banner not found' });
                }
        } catch (error) {
                console.error('Error updating Hero Banner:', error);
                res.status(500).json({ message: 'Error updating Hero Banner' });
        }
}

// Function to delete a Hero Banner by ID

async function deleteHeroBannerByIdCont(req: Request, res: Response) {
        try {
                const banner_id = parseInt(req.params.banner_id);
                const restaurant_id = parseInt(req.params.restaurant_id);
                const result = await deleteHeroBannerById(banner_id, restaurant_id);
                if(result){
                        res.status(200).json({ message: 'Hero Banner deleted successfully' });
                }
                else{
                        res.status(404).json({ message: 'Hero Banner not found' });
                }
        } catch (error) {
                console.error('Error deleting Hero Banner:', error);
                res.status(500).json({ message: 'Error deleting Hero Banner' });
        }
}

export {
        getAllRestaurantHeroBannersCont,
        getHeroBannerByIdCont,
        createHeroBannerCont,
        updateHeroBannerByIdCont,
        deleteHeroBannerByIdCont
};
