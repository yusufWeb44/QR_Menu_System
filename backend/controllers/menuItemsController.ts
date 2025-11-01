// backend/controllers/menu_itemsController.ts
// ============================================
import { Request, Response } from 'express';
import {
    getAllItemsByCategory,
    getItemById,
    createItem,
    updateItem,
    deleteItem
} from '../models/menu_itemsModel';

// Get all Items by Category
async function getAllItemsByCategoryCont(req: Request, res: Response) {
    try {
        const category_id = Number(req.params.category_id);
        const items = await getAllItemsByCategory(category_id);
        res.status(200).json(items);
    } catch (error) {
        console.error('Error fetching items by category:', error);
        res.status(500).json({ message: 'Error fetching items by category' });
    }
}

// Get Item by ID
async function getItemByIdCont(req: Request, res: Response) {
    try {
        const item_id = Number(req.params.item_id);
        const item = await getItemById(item_id);
        res.status(200).json(item);
    } catch (error: any) {
        console.error('Error fetching item by ID:', error);
        if (error.message === 'Item not found') {
            res.status(404).json({ message: 'Item not found' });
        } else {
            res.status(500).json({ message: 'Error fetching item by ID' });
        }
    }
}

// Create Item
async function createItemCont(req: Request, res: Response) {
    try {
        const { category_id, item_name, item_description, item_price, item_image, item_discount } = req.body;
        
        if (!category_id || !item_name || !item_description || item_price === undefined) {
            return res.status(400).json({ 
                message: 'Category ID, item name, description, and price are required' 
            });
        }
        
        const result = await createItem({
            category_id,
            item_name,
            item_description,
            item_price,
            item_image,
            item_discount
        });
        
        res.status(201).json({
            success: true,
            message: 'Item created successfully',
            data: result
        });
    } catch (error) {
        console.error('Error creating item:', error);
        res.status(500).json({ message: 'Error creating item' });
    }
}

// Update Item
async function updateItemCont(req: Request, res: Response) {
    try {
        const item_id = Number(req.params.item_id);
        const { item_name, item_description, item_price, item_discount, is_active, item_image } = req.body;
        
        const result = await updateItem(item_id, {
            item_name,
            item_description,
            item_price,
            item_discount,
            is_active,
            item_image
        });
        
        res.status(200).json({
            success: true,
            message: 'Item updated successfully',
            data: result
        });
    } catch (error: any) {
        console.error('Error updating item:', error);
        if (error.message === 'Item not found') {
            res.status(404).json({ message: 'Item not found' });
        } else if (error.message === 'No fields to update') {
            res.status(400).json({ message: 'No fields to update' });
        } else {
            res.status(500).json({ message: 'Error updating item' });
        }
    }
}

// Delete Item
async function deleteItemCont(req: Request, res: Response) {
    try {
        const item_id = Number(req.params.item_id);
        const result = await deleteItem(item_id);
        res.status(200).json({
            success: true,
            message: 'Item deleted successfully',
            data: result
        });
    } catch (error: any) {
        console.error('Error deleting item:', error);
        if (error.message === 'Item not found') {
            res.status(404).json({ message: 'Item not found' });
        } else {
            res.status(500).json({ message: 'Error deleting item' });
        }
    }
}

export {
    getAllItemsByCategoryCont,
    getItemByIdCont,
    createItemCont,
    updateItemCont,
    deleteItemCont
};