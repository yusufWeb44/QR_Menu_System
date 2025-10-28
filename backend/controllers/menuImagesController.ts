// backend/controllers/menuImagesController.ts
import { Request, Response } from 'express';
import * as menuImageModel from '../models/menu_imagesModel';

// جلب جميع صور صنف معين

export const getImagesByItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { item_id } = req.params;

    if (!item_id) {
      res.status(400).json({
        success: false,
        message: 'item_id is required'
      });
      return;
    }

    const images = await menuImageModel.getImagesByItem(Number(item_id));

    res.json({
      success: true,
      message: 'Images fetched successfully',
      data: images
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// جلب صورة واحدة

export const getImageById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { menu_image_id } = req.params;

    if (!menu_image_id) {
      res.status(400).json({
        success: false,
        message: 'menu_image_id is required'
      });
      return;
    }

    const image = await menuImageModel.getImageById(Number(menu_image_id));

    res.json({
      success: true,
      message: 'Image fetched successfully',
      data: image
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// إضافة صورة جديدة

export const createImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { item_id, image_url, is_main } = req.body;

    if (!item_id || !image_url) {
      res.status(400).json({
        success: false,
        message: 'item_id and image_url are required'
      });
      return;
    }

    if (typeof image_url !== 'string' || image_url.trim() === '') {
      res.status(400).json({
        success: false,
        message: 'image_url must be a non-empty string'
      });
      return;
    }

    const result = await menuImageModel.createImage({
      item_id,
      image_url: image_url.trim(),
      is_main: is_main || false
    });

    res.status(201).json({
      success: true,
      message: 'Image created successfully',
      data: {
        imageId: (result as any).insertId
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// تحديث صورة

export const updateImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { menu_image_id } = req.params;
    const { image_url, is_main } = req.body;

    if (!menu_image_id) {
      res.status(400).json({
        success: false,
        message: 'menu_image_id is required'
      });
      return;
    }

    if (!image_url && is_main === undefined) {
      res.status(400).json({
        success: false,
        message: 'At least one field (image_url or is_main) is required'
      });
      return;
    }

    if (image_url && (typeof image_url !== 'string' || image_url.trim() === '')) {
      res.status(400).json({
        success: false,
        message: 'image_url must be a non-empty string'
      });
      return;
    }

    await menuImageModel.updateImage(Number(menu_image_id), {
      image_url: image_url?.trim(),
      is_main
    });

    res.json({
      success: true,
      message: 'Image updated successfully'
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// حذف صورة

export const deleteImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { menu_image_id } = req.params;

    if (!menu_image_id) {
      res.status(400).json({
        success: false,
        message: 'menu_image_id is required'
      });
      return;
    }

    await menuImageModel.deleteImage(Number(menu_image_id));

    res.json({
      success: true,
      message: 'Image deleted successfully'
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};
