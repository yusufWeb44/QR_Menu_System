// backend/controllers/restaurant_configController.ts
import { Request, Response } from 'express';
import {
    getAllConfigsByRestaurantId,
    updateConfigById
} from '../models/restaurant_configModel';

// Function to get all restaurant configurations by Restaurant ID

async function getRestaurantConfigContById(req: Request, res: Response) {
        try {
        // router.get('/restaurants/:restaurant_id/config', getRestaurantConfigContById);
        const restaurant_id = Number(req.params.restaurant_id);
        const config = await getAllConfigsByRestaurantId(restaurant_id);
        if (config) {
                res.status(200).json(config);
        }
        else {
                res.status(404).json({ message: 'Restaurant Configuration not found' }); // 404 = Not Found
        }
        } catch (error) {
                console.log(error);
                res.status(500).json({ message: 'Internal Server Error' }); // 500 = Internal Server Error
        }
}

// Function to update restaurant configuration by Restaurant ID

async function updateRestaurantConfigContById(req: Request, res: Response) {
        try {
        // router.put('/restaurants/:restaurant_id/config', updateRestaurantConfigContById);
        const restaurant_id = Number(req.params.restaurant_id);
        const updatedData = req.body;
        const result = await updateConfigById(restaurant_id, updatedData);
        if (result) {
            res.status(200).json({ message: 'Restaurant Configuration updated successfully' });
        } else {
            res.status(404).json({ message: 'Restaurant Configuration not found' });
                }
        } catch (error) {
                console.log(error);
                res.status(500).json({ message: 'Internal Server Error' });
        }
}

export {
    getRestaurantConfigContById,
    updateRestaurantConfigContById
};
