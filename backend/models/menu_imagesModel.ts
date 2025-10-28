// backend/models/menu_imagesModel.ts
import pool from '../config/database';

const getImagesByItem = async (item_id: number) => {
  const query = 'SELECT * FROM Menu_Images WHERE item_id = ?';
  const [images] = await pool.query(query, [item_id]);
  return images;
};

const getImageById = async (menu_image_id: number) => {
  const query = 'SELECT * FROM Menu_Images WHERE menu_image_id = ?';
  const [image] = await pool.query(query, [menu_image_id]);
  
  if (!image || image.length === 0) {
    throw new Error('Image not found');
  }
  
  return image[0];
};

const createImage = async (imageData: {
  item_id: number;
  image_url: string;
  is_main?: boolean;
}) => {
  const is_main = imageData.is_main || false;
  
  // إذا كانت الصورة الرئيسية، عطل الصور الرئيسية الأخرى

  if (is_main) {
    await pool.query('UPDATE Menu_Images SET is_main = false WHERE item_id = ?', [imageData.item_id]);
  }
  
  const query = 'INSERT INTO Menu_Images (item_id, image_url, is_main) VALUES (?, ?, ?)';
  const [result] = await pool.query(query, [imageData.item_id, imageData.image_url, is_main]);
  
  return result;
};

const updateImage = async (
  menu_image_id: number,
  updateData: {
    image_url?: string;
    is_main?: boolean;
  }
) => {
  // تأكد إن الصورة موجودة

  const image = await getImageById(menu_image_id);
  
  // بناء الـ query حسب البيانات المُرسلة

  const updates: string[] = [];
  const values: any[] = [];
  
  if (updateData.image_url !== undefined) {
    updates.push('image_url = ?');
    values.push(updateData.image_url);
  }
  
  if (updateData.is_main !== undefined) {
    // إذا كانت الصورة الرئيسية، عطل الصور الرئيسية الأخرى
    
    if (updateData.is_main) {
      await pool.query('UPDATE Menu_Images SET is_main = false WHERE item_id = ? AND menu_image_id != ?', [image.item_id, menu_image_id]);
    }
    
    updates.push('is_main = ?');
    values.push(updateData.is_main);
  }
  
  if (updates.length === 0) {
    throw new Error('No fields to update');
  }
  
  values.push(menu_image_id);
  
  const query = `UPDATE Menu_Images SET ${updates.join(', ')} WHERE menu_image_id = ?`;
  const [result] = await pool.query(query, values);
  
  return result;
};

const deleteImage = async (menu_image_id: number) => {
  // تأكد إن الصورة موجودة
  await getImageById(menu_image_id);
  
  const deleteQuery = 'DELETE FROM Menu_Images WHERE menu_image_id = ?';
  const [result] = await pool.query(deleteQuery, [menu_image_id]);
  
  return result;
};

export { getImagesByItem, getImageById, createImage, updateImage, deleteImage };