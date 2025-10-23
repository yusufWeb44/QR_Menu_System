//                        menuItemsController.ts
import { Request, Response } from 'express';
import * as menuItemModel from '../models/menu_itemsModel';

// جلب جميع الأصناف في تصنيف معين

export const getAllItemsByCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category_id } = req.params;

    if (!category_id) {
      res.status(400).json({
        success: false,
        message: 'category_id is required'
      });
      return;
    }

    const items = await menuItemModel.getAllItemsByCategory(Number(category_id));

    res.json({
      success: true,
      message: 'Items fetched successfully',
      data: items
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// جلب صنف واحد

export const getItemById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { item_id } = req.params;

    if (!item_id) {
      res.status(400).json({
        success: false,
        message: 'item_id is required'
      });
      return;
    }

    const item = await menuItemModel.getItemById(Number(item_id));

    res.json({
      success: true,
      message: 'Item fetched successfully',
      data: item
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// إنشاء صنف جديد

export const createItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category_id, item_name, item_description, item_price, image_url } = req.body;

    if (!category_id || !item_name || !item_price) {
      res.status(400).json({
        success: false,
        message: 'category_id, item_name, and item_price are required'
      });
      return;
    }

    if (typeof item_price !== 'number' || item_price <= 0) {
      res.status(400).json({
        success: false,
        message: 'item_price must be a positive number'
      });
      return;
    }

    const result = await menuItemModel.createItem({
      category_id,
      item_name,
      item_description: item_description || '',
      item_price,
      image_url: image_url || null
    });

    res.status(201).json({
      success: true,
      message: 'Item created successfully',
      data: {
        itemId: (result as any).insertId
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// تحديث صنف

export const updateItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { item_id } = req.params;
    const { item_name, item_description, item_price, is_active, image_url } = req.body;

    if (!item_id) {
      res.status(400).json({
        success: false,
        message: 'item_id is required'
      });
      return;
    }

    if (!item_name && !item_description && item_price === undefined && is_active === undefined && image_url === undefined) {
      res.status(400).json({
        success: false,
        message: 'At least one field is required to update'
      });
      return;
    }

    if (item_price !== undefined && (typeof item_price !== 'number' || item_price <= 0)) {
      res.status(400).json({
        success: false,
        message: 'item_price must be a positive number'
      });
      return;
    }

    await menuItemModel.updateItem(Number(item_id), {
      item_name,
      item_description,
      item_price,
      is_active,
      image_url
    });

    res.json({
      success: true,
      message: 'Item updated successfully'
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// حذف صنف
export const deleteItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { item_id } = req.params;

    if (!item_id) {
      res.status(400).json({
        success: false,
        message: 'item_id is required'
      });
      return;
    }

    await menuItemModel.deleteItem(Number(item_id));

    res.json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};


// ===== src/routes/menuItemsRoutes.ts =====
import { Router } from 'express';
import * as menuItemController from '../controllers/menuItemsController';

const router = Router();

// جلب جميع الأصناف في تصنيف معين
router.get('/categories/:category_id/items', menuItemController.getAllItemsByCategory);
// جلب صنف واحد
router.get('/items/:item_id', menuItemController.getItemById);
// إنشاء صنف جديد
router.post('/items', menuItemController.createItem);
// تحديث صنف
router.put('/items/:item_id', menuItemController.updateItem);
// حذف صنف
router.delete('/items/:item_id', menuItemController.deleteItem);

export default router;