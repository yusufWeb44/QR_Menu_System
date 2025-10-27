// backend/controllers/featuredItemsController.ts
import { Request, Response } from 'express';
import {
    getAllFeaturedItems,
    getFeaturedItemsByBranchId,
    getFeaturedItemById,
    createFeaturedItem,
    deleteFeaturedItemById,
    deleteFeaturedItemsByBranchId
} from '../models/Featured_ItemsModel';

// Get all Featured Items
// GET /featured-items
async function getAllFeaturedItemsCont(req: Request, res: Response) {
    try {
        const items = await getAllFeaturedItems();
        res.status(200).json(items);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Get Featured Items by Branch ID
// GET /branches/:branch_id/featured-items
async function getFeaturedItemsByBranchIdCont(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const items = await getFeaturedItemsByBranchId(branch_id);
        if (items.length > 0) {
            res.status(200).json(items);
        } else {
            res.status(404).json({ message: 'No Featured Items found for this branch' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Get Featured Item by ID
// GET /featured-items/:featured_id
async function getFeaturedItemByIdCont(req: Request, res: Response) {
    try {
        const featured_id = Number(req.params.featured_id);
        const item = await getFeaturedItemById(featured_id);
        if (item) {
            res.status(200).json(item);
        } else {
            res.status(404).json({ message: 'Featured Item not found' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Create a new Featured Item
// POST /featured-items
async function createFeaturedItemCont(req: Request, res: Response) {
    try {
        const { branch_id, item_id } = req.body;
        const result = await createFeaturedItem({ branch_id, item_id });
        if (result.success) {
            res.status(201).json({ message: 'Featured Item created successfully' });
        } else {
            res.status(400).json({ message: 'Failed to create Featured Item' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Delete a Featured Item by ID
// DELETE /featured-items/:featured_id
async function deleteFeaturedItemByIdCont(req: Request, res: Response) {
    try {
        const featured_id = Number(req.params.featured_id);
        const result = await deleteFeaturedItemById(featured_id);
        if (result.success) {
            res.status(200).json({ message: 'Featured Item deleted successfully' });
        } else {
            res.status(404).json({ message: 'Featured Item not found' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Delete all Featured Items by Branch ID
// DELETE /branches/:branch_id/featured-items
async function deleteFeaturedItemsByBranchIdCont(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const result = await deleteFeaturedItemsByBranchId(branch_id);
        if (result.success) {
            res.status(200).json({ message: 'All Featured Items for this branch deleted successfully' });
        } else {
            res.status(404).json({ message: 'No Featured Items found for this branch' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// Exporting all controller functions
export {
    getAllFeaturedItemsCont,
    getFeaturedItemsByBranchIdCont,
    getFeaturedItemByIdCont,
    createFeaturedItemCont,
    deleteFeaturedItemByIdCont,
    deleteFeaturedItemsByBranchIdCont
};