// backend/controllers/restaurantsController.ts
import { Request, Response } from 'express';
import {
    getAllRestaurants,
    getRestaurantById,
    getRestaurantByName,
    createRestaurant,
    deleteRestaurantById,
    updateRestaurantById,
    getRestaurantBasicInfo
} from '../models/restaurantsModel';

// Function to get all restaurants

async function getAllRestaurantsCont(req: Request, res: Response) {
    try {
        // router.get('/restaurants', getAllRestaurantsCont);
        const restaurants = await getAllRestaurants();
        res.status(200).json(restaurants);// 200 = OK
    } catch (error) {
        console.error('Error fetching restaurants:', error);
        res.status(500).json({ message: 'Error fetching restaurants' }); // 500 = Internal Server Error
    }
}

// Function to get a restaurant by ID

async function getRestaurantContById(req: Request, res: Response) {
        try {
        // router.get('/restaurants/:restaurant_id', getRestaurantContById);
        const restaurant_id = Number(req.params.restaurant_id);
        const restaurant = await getRestaurantById(restaurant_id);
        if (restaurant) {
            res.status(200).json(restaurant);
        } else {
            res.status(404).json({ message: 'Restaurant not found' }); // 404 = Not Found
        }
        } catch (error) {
        console.error('Error fetching restaurant by ID:', error);
        res.status(500).json({ message: 'Error fetching restaurant by ID' });
    }
}

// Function to get a restaurant by Name

async function getRestaurantContByName(req: Request, res: Response) {
    try {
        // router.get('/restaurants/name/:restaurant_name', getRestaurantContByName);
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

// Function to create a new restaurant

async function createRestaurantCont(req: Request, res: Response) {
        try {
        // router.post('/restaurants', createRestaurantCont);
        const { restaurant_name, restaurant_phone, restaurant_email, restaurant_description } = req.body;
        const result = await createRestaurant({ restaurant_name, restaurant_phone, restaurant_email, restaurant_description });
        res.status(201).json(result); // 201 = Created
    } catch (error) {
        console.error('Error creating restaurant:', error);
        res.status(500).json({ message: 'Error creating restaurant' });
    }
}

// Function to delete a restaurant by ID

async function deleteRestaurantContById(req: Request, res: Response) {
        try {
        // router.delete('/restaurants/:restaurant_id', deleteRestaurantContById);
        const restaurant_id = Number(req.params.restaurant_id);
        const result  = await deleteRestaurantById(restaurant_id);
        res.status(200).json(result);
        } catch (error) {
        console.error('Error deleting restaurant by ID:', error);
        res.status(500).json({ message: 'Error deleting restaurant by ID' });
    }
}

// Function to update a restaurant by ID
async function updateRestaurantContById(req: Request, res: Response) {
        try {
        // router.put('/restaurants/:restaurant_id', updateRestaurantContById);
        const restaurant_id = Number(req.params.restaurant_id);
        const { restaurant_name, restaurant_phone, restaurant_email, restaurant_description } = req.body;
        const result = await updateRestaurantById(restaurant_id, { restaurant_name, restaurant_phone, restaurant_email, restaurant_description });
        res.status(200).json(result);
    } catch (error) {
        console.error('Error updating restaurant by ID:', error);
        res.status(500).json({ message: 'Error updating restaurant by ID' });
    }
}

// Function to get basic info of a restaurant by ID

async function getRestaurantBasicInfoCont(req: Request, res: Response) {                                                                                    
    try {
        // router.get('/restaurants/:restaurant_id/basic-info', getRestaurantBasicInfoCont);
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

// Exporting all controller functions
export {
    getAllRestaurantsCont,
    getRestaurantContById,
    getRestaurantContByName,
    createRestaurantCont,
    deleteRestaurantContById,
    updateRestaurantContById,
    getRestaurantBasicInfoCont
};