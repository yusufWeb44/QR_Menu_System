// backend/controllers/restaurantConfigController.ts
// ============================================
import { Request, Response } from 'express';
import {
    getAllConfigsByRestaurantId,
    getConfigByRestaurantSlug,
    updateConfigById,
    createConfig
} from '../models/restaurant_ConfigModel';

// Get all Restaurant Configurations by Restaurant ID
async function getAllConfigsByRestaurantIdCont(req: Request, res: Response) {
    try {
        const restaurant_id = Number(req.params.restaurant_id);
        const configs = await getAllConfigsByRestaurantId(restaurant_id);
        res.status(200).json(configs);
    } catch (error) {
        console.error('Error fetching restaurant configurations:', error);
        res.status(500).json({ message: 'Error fetching restaurant configurations' });
    }
}

// Get Restaurant Config by Slug
async function getConfigByRestaurantSlugCont(req: Request, res: Response) {
    try {
        const restaurant_slug = req.params.restaurant_slug;
        const config = await getConfigByRestaurantSlug(restaurant_slug);
        if (config) {
            res.status(200).json(config);
        } else {
            res.status(404).json({ message: 'Restaurant configuration not found' });
        }
    } catch (error) {
        console.error('Error fetching restaurant config by slug:', error);
        res.status(500).json({ message: 'Error fetching restaurant config by slug' });
    }
}

// Update Restaurant Configuration by ID
async function updateConfigByIdCont(req: Request, res: Response) {
    try {
        const restaurant_id = Number(req.params.restaurant_id);
        const { background_color, background_image, restaurant_logo } = req.body;
        
        const result = await updateConfigById(restaurant_id, {
            background_color,
            background_image,
            restaurant_logo
        });
        
        if (result.success) {
            res.status(200).json({
                success: true,
                message: 'Configuration updated successfully'
            });
        } else {
            res.status(400).json({ message: result.message || 'No fields to update' });
        }
    } catch (error) {
        console.error('Error updating restaurant configuration:', error);
        res.status(500).json({ message: 'Error updating restaurant configuration' });
    }
}

// Create Restaurant Configuration
async function createConfigCont(req: Request, res: Response) {
    try {
        const restaurant_id = Number(req.params.restaurant_id);
        const { background_color, background_image, restaurant_logo } = req.body;
        
        const result = await createConfig(restaurant_id, {
            background_color,
            background_image,
            restaurant_logo
        });
        
        if (result.success) {
            res.status(201).json({
                success: true,
                message: 'Configuration created successfully'
            });
        } else {
            res.status(400).json({ message: 'Failed to create configuration' });
        }
    } catch (error) {
        console.error('Error creating restaurant configuration:', error);
        res.status(500).json({ message: 'Error creating restaurant configuration' });
    }
}

export {
    getAllConfigsByRestaurantIdCont,
    getConfigByRestaurantSlugCont,
    updateConfigByIdCont,
    createConfigCont
};