// backend/controllers/menu_imagesController.ts
// ============================================
import { Request, Response } from 'express';
import {
    getImagesByItem,
    getImageById,
    createImage,
    updateImage,
    deleteImage
} from '../models/menu_imagesModel';

// Get all Images by Item ID
async function getImagesByItemCont(req: Request, res: Response) {
    try {
        const item_id = Number(req.params.item_id);
        const images = await getImagesByItem(item_id);
        res.status(200).json(images);
    } catch (error) {
        console.error('Error fetching images by item:', error);
        res.status(500).json({ message: 'Error fetching images by item' });
    }
}

// Get Image by ID
async function getImageByIdCont(req: Request, res: Response) {
    try {
        const menu_image_id = Number(req.params.menu_image_id);
        const image = await getImageById(menu_image_id);
        res.status(200).json(image);
    } catch (error: any) {
        console.error('Error fetching image by ID:', error);
        if (error.message === 'Image not found') {
            res.status(404).json({ message: 'Image not found' });
        } else {
            res.status(500).json({ message: 'Error fetching image by ID' });
        }
    }
}

// Create Image
async function createImageCont(req: Request, res: Response) {
    try {
        const { item_id, image_url, is_main } = req.body;
        
        if (!item_id || !image_url) {
            return res.status(400).json({ message: 'Item ID and image URL are required' });
        }
        
        const result = await createImage({ item_id, image_url, is_main });
        res.status(201).json({
            success: true,
            message: 'Image created successfully',
            data: result
        });
    } catch (error) {
        console.error('Error creating image:', error);
        res.status(500).json({ message: 'Error creating image' });
    }
}

// Update Image
async function updateImageCont(req: Request, res: Response) {
    try {
        const menu_image_id = Number(req.params.menu_image_id);
        const { image_url, is_main } = req.body;
        
        const result = await updateImage(menu_image_id, { image_url, is_main });
        res.status(200).json({
            success: true,
            message: 'Image updated successfully',
            data: result
        });
    } catch (error: any) {
        console.error('Error updating image:', error);
        if (error.message === 'Image not found') {
            res.status(404).json({ message: 'Image not found' });
        } else if (error.message === 'No fields to update') {
            res.status(400).json({ message: 'No fields to update' });
        } else {
            res.status(500).json({ message: 'Error updating image' });
        }
    }
}

// Delete Image
async function deleteImageCont(req: Request, res: Response) {
    try {
        const menu_image_id = Number(req.params.menu_image_id);
        const result = await deleteImage(menu_image_id);
        res.status(200).json({
            success: true,
            message: 'Image deleted successfully',
            data: result
        });
    } catch (error: any) {
        console.error('Error deleting image:', error);
        if (error.message === 'Image not found') {
            res.status(404).json({ message: 'Image not found' });
        } else {
            res.status(500).json({ message: 'Error deleting image' });
        }
    }
}

export {
    getImagesByItemCont,
    getImageByIdCont,
    createImageCont,
    updateImageCont,
    deleteImageCont
};