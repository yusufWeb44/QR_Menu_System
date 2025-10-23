//                      menuCategoriesController.ts 

import { Request, Response } from 'express';
import * as menuCategoryModel from '../models/menu_categoriesModel';

// جلب جميع التصنيفات للفرع

export const getAllCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const { branch_id } = req.params;

    if (!branch_id) {
      res.status(400).json({
        success: false,
        message: 'branch_id is required'
      });
      return;
    }

    const categories = await menuCategoryModel.getAllCategories(Number(branch_id));

    res.json({
      success: true,
      message: 'Categories fetched successfully',
      data: categories
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// جلب تصنيف واحد

export const getCategoryById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { branch_id, categoryId } = req.params;

    if (!branch_id || !categoryId) {
      res.status(400).json({
        success: false,
        message: 'branch_id and categoryId are required'
      });
      return;
    }

    const category = await menuCategoryModel.getCategoryById(Number(branch_id), Number(categoryId));

    res.json({
      success: true,
      message: 'Category fetched successfully',
      data: category
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// إنشاء تصنيف جديد

export const createCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { branch_id, category_name, category_image } = req.body;

    if (!branch_id || !category_name) {
      res.status(400).json({
        success: false,
        message: 'branch_id and category_name are required'
      });
      return;
    }

    const result = await menuCategoryModel.createCategory({
      branch_id,
      category_name,
      category_image: category_image || null
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: {
        categoryId: (result as any).insertId
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// تحديث تصنيف

export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { branch_id, categoryId } = req.params;
    const { category_name, category_image } = req.body;

    if (!branch_id || !categoryId) {
      res.status(400).json({
        success: false,
        message: 'branch_id and categoryId are required'
      });
      return;
    }

    if (!category_name && category_image === undefined) {
      res.status(400).json({
        success: false,
        message: 'At least one field (category_name or category_image) is required'
      });
      return;
    }

    await menuCategoryModel.updateCategory(Number(branch_id), Number(categoryId), {
      category_name,
      category_image: category_image || null
    });

    res.json({
      success: true,
      message: 'Category updated successfully'
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// حذف تصنيف

export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { branch_id, categoryId } = req.params;

    if (!branch_id || !categoryId) {
      res.status(400).json({
        success: false,
        message: 'branch_id and categoryId are required'
      });
      return;
    }

    await menuCategoryModel.deleteCategory(Number(branch_id), Number(categoryId));

    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};