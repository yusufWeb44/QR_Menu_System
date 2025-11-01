// backend/controllers/restaurantsController.ts (محدث بالكامل)
// ============================================
import { Request, Response } from 'express';
import {
    getAllRestaurants,
    getRestaurantById,
    getRestaurantByName,
    getRestaurantBySlug,
    getRestaurantWithConfigBySlug,
    getRestaurantBasicInfo,
    createRestaurant,
    deleteRestaurantById,
    updateRestaurantById
} from '../models/restaurantsModel';

// Get all restaurants
async function getAllRestaurantsCont(req: Request, res: Response) {
    try {
        const restaurants = await getAllRestaurants();
        res.status(200).json(restaurants);
    } catch (error) {
        console.error('Error fetching restaurants:', error);
        res.status(500).json({ message: 'Error fetching restaurants' });
    }
}

// Get a restaurant by ID
async function getRestaurantContById(req: Request, res: Response) {
    try {
        const restaurant_id = Number(req.params.restaurant_id);
        const restaurant = await getRestaurantById(restaurant_id);
        if (restaurant) {
            res.status(200).json(restaurant);
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        console.error('Error fetching restaurant by ID:', error);
        res.status(500).json({ message: 'Error fetching restaurant by ID' });
    }
}

// Get a restaurant by Name
async function getRestaurantContByName(req: Request, res: Response) {
    try {
        const restaurant_name = req.params.restaurant_name;
        const restaurant = await getRestaurantByName(restaurant_name);
        if (restaurant) {
            res.status(200).json(restaurant);
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        console.error('Error fetching restaurant by Name:', error);
        res.status(500).json({ message: 'Error fetching restaurant by Name' });
    }
}

// Get a restaurant by Slug 
async function getRestaurantContBySlug(req: Request, res: Response) {
    try {
        const slug = req.params.restaurant_slug;
        const restaurant = await getRestaurantBySlug(slug);
        if (restaurant) {
            res.status(200).json(restaurant);
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        console.error('Error fetching restaurant by slug:', error);
        res.status(500).json({ message: 'Error fetching restaurant by slug' });
    }
}

// Get Restaurant with Config by Slug 
async function getRestaurantWithConfigContBySlug(req: Request, res: Response) {
    try {
        const slug = req.params.restaurant_slug;
        const restaurant = await getRestaurantWithConfigBySlug(slug);
        if (restaurant) {
            res.status(200).json(restaurant);
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        console.error('Error fetching restaurant with config:', error);
        res.status(500).json({ message: 'Error fetching restaurant with config' });
    }
}

// Get basic info of a restaurant by ID
async function getRestaurantBasicInfoCont(req: Request, res: Response) {
    try {
        const restaurant_id = Number(req.params.restaurant_id);
        const restaurant = await getRestaurantBasicInfo(restaurant_id);
        if (restaurant) {
            res.status(200).json(restaurant);
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        console.error('Error fetching restaurant basic info by ID:', error);
        res.status(500).json({ message: 'Error fetching restaurant basic info by ID' });
    }
}

// Create a new restaurant
async function createRestaurantCont(req: Request, res: Response) {
    try {
        const { restaurant_name, restaurant_phone, restaurant_email, restaurant_description } = req.body;
        
        if (!restaurant_name) {
            return res.status(400).json({ message: 'Restaurant name is required' });
        }
        
        const result = await createRestaurant({ 
            restaurant_name, 
            restaurant_phone, 
            restaurant_email, 
            restaurant_description 
        });
        
        res.status(201).json({
            success: result.success,
            message: 'Restaurant created successfully',
            data: {
                restaurant_id: result.restaurant_id,
                restaurant_slug: result.restaurant_slug
            }
        });
    } catch (error) {
        console.error('Error creating restaurant:', error);
        res.status(500).json({ message: 'Error creating restaurant' });
    }
}

// Delete a restaurant by ID
async function deleteRestaurantContById(req: Request, res: Response) {
    try {
        const restaurant_id = Number(req.params.restaurant_id);
        const result = await deleteRestaurantById(restaurant_id);
        res.status(200).json(result);
    } catch (error) {
        console.error('Error deleting restaurant by ID:', error);
        res.status(500).json({ message: 'Error deleting restaurant by ID' });
    }
}

// Update a restaurant by ID
async function updateRestaurantContById(req: Request, res: Response) {
    try {
        const restaurant_id = Number(req.params.restaurant_id);
        const { restaurant_name, restaurant_phone, restaurant_email, restaurant_description } = req.body;
        const result = await updateRestaurantById(restaurant_id, { 
            restaurant_name, 
            restaurant_phone, 
            restaurant_email, 
            restaurant_description 
        });
        res.status(200).json(result);
    } catch (error) {
        console.error('Error updating restaurant by ID:', error);
        res.status(500).json({ message: 'Error updating restaurant by ID' });
    }
}

export {
    getAllRestaurantsCont,
    getRestaurantContById,
    getRestaurantContByName,
    getRestaurantContBySlug,
    getRestaurantWithConfigContBySlug,
    createRestaurantCont,
    deleteRestaurantContById,
    updateRestaurantContById,
    getRestaurantBasicInfoCont
};