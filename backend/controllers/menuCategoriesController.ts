// backend/controllers/menu_categoriesController.ts
// ============================================
import { Request, Response } from 'express';
import {
    getAllCategories,
    getCategoriesBySlugAndBranchId,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} from '../models/menu_categoriesModel';

// Get all Categories by Branch ID
async function getAllCategoriesCont(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const categories = await getAllCategories(branch_id);
        res.status(200).json(categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ message: 'Error fetching categories' });
    }
}

// Get Categories by Restaurant Slug and Branch ID
async function getCategoriesBySlugAndBranchIdCont(req: Request, res: Response) {
    try {
        const { restaurant_slug, branch_id } = req.params;
        const categories = await getCategoriesBySlugAndBranchId(restaurant_slug, Number(branch_id));
        res.status(200).json(categories);
    } catch (error) {
        console.error('Error fetching categories by slug and branch:', error);
        res.status(500).json({ message: 'Error fetching categories by slug and branch' });
    }
}

// Get Category by ID
async function getCategoryByIdCont(req: Request, res: Response) {
    try {
        const { branch_id, category_id } = req.params;
        const category = await getCategoryById(Number(branch_id), Number(category_id));
        res.status(200).json(category);
    } catch (error: any) {
        console.error('Error fetching category by ID:', error);
        if (error.message === 'Category not found') {
            res.status(404).json({ message: 'Category not found' });
        } else {
            res.status(500).json({ message: 'Error fetching category by ID' });
        }
    }
}

// Create Category
async function createCategoryCont(req: Request, res: Response) {
    try {
        const { branch_id, category_name, category_image } = req.body;
        
        if (!branch_id || !category_name) {
            return res.status(400).json({ message: 'Branch ID and category name are required' });
        }
        
        const result = await createCategory({ branch_id, category_name, category_image });
        res.status(201).json({
            success: true,
            message: 'Category created successfully',
            data: result
        });
    } catch (error) {
        console.error('Error creating category:', error);
        res.status(500).json({ message: 'Error creating category' });
    }
}

// Update Category
async function updateCategoryCont(req: Request, res: Response) {
    try {
        const { branch_id, category_id } = req.params;
        const { category_name, category_image } = req.body;
        
        const result = await updateCategory(
            Number(branch_id),
            Number(category_id),
            { category_name, category_image }
        );
        
        res.status(200).json({
            success: true,
            message: 'Category updated successfully',
            data: result
        });
    } catch (error: any) {
        console.error('Error updating category:', error);
        if (error.message === 'Category not found for this branch') {
            res.status(404).json({ message: 'Category not found for this branch' });
        } else if (error.message === 'No fields to update') {
            res.status(400).json({ message: 'No fields to update' });
        } else {
            res.status(500).json({ message: 'Error updating category' });
        }
    }
}

// Delete Category
async function deleteCategoryCont(req: Request, res: Response) {
    try {
        const { branch_id, category_id } = req.params;
        const result = await deleteCategory(Number(branch_id), Number(category_id));
        res.status(200).json({
            success: true,
            message: 'Category deleted successfully',
            data: result
        });
    } catch (error: any) {
        console.error('Error deleting category:', error);
        if (error.message === 'Category not found for this branch') {
            res.status(404).json({ message: 'Category not found for this branch' });
        } else {
            res.status(500).json({ message: 'Error deleting category' });
        }
    }
}

export {
    getAllCategoriesCont,
    getCategoriesBySlugAndBranchIdCont,
    getCategoryByIdCont,
    createCategoryCont,
    updateCategoryCont,
    deleteCategoryCont
};