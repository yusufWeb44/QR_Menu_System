// backend/models/menu_itemsModel.ts
import pool from '../config/database';

// جلب كل العناصر من الصنف

const getAllItemsByCategory = async (category_id: number) => {
  const query = 'SELECT * FROM Menu_Items WHERE category_id = ?';
  const [items] = await pool.query(query, [category_id]);
  return items;
};

// جلب عنصر
const getItemById = async (item_id: number) => {
  const query = 'SELECT * FROM Menu_Items WHERE item_id = ?';
  const [item] = await pool.query(query, [item_id]);
  
  if (!item || item.length === 0) {
    throw new Error('Item not found');
  }
  
  return item[0];
};

const createItem = async (itemData: {
  category_id: number;
  item_name: string;
  item_description: string;
  item_price: number;
  image_url?: string;
}) => {
  const query = 'INSERT INTO Menu_Items (category_id, item_name, item_description, item_price, image_url, is_active) VALUES (?, ?, ?, ?, ?, true)';
  const [result] = await pool.query(query, [
    itemData.category_id,
    itemData.item_name,
    itemData.item_description,
    itemData.item_price,
    itemData.image_url || null
  ]);
  return result;
};
const updateItem = async (
  item_id: number,
  updateData: {
    item_name?: string;
    item_description?: string;
    item_price?: number;
    is_active?: boolean;
    image_url?: string
  }
) => {
  // تأكد إن الصنف موجود

  await getItemById(item_id);
  
  // بناء الـ query حسب البيانات المُرسلة

  const updates: string[] = [];
  const values: any[] = [];
  
  if (updateData.item_name !== undefined) {
    updates.push('item_name = ?');
    values.push(updateData.item_name);
  }
  
  if (updateData.item_description !== undefined) {
    updates.push('item_description = ?');
    values.push(updateData.item_description);
  }
  
  if (updateData.item_price !== undefined) {
    updates.push('item_price = ?');
    values.push(updateData.item_price);
  }

  if (updateData.image_url !== undefined) {
  updates.push('image_url = ?');
  values.push(updateData.image_url);
}
  
  if (updateData.is_active !== undefined) {
    updates.push('is_active = ?');
    values.push(updateData.is_active);
  }
  
  if (updates.length === 0) {
    throw new Error('No fields to update');
  }
  
  values.push(item_id);
  
  const query = `UPDATE Menu_Items SET ${updates.join(', ')} WHERE item_id = ?`;
  const [result] = await pool.query(query, values);
  
  return result;
};

const deleteItem = async (item_id: number) => {
  // تأكد إن الصنف موجود

  await getItemById(item_id);
  
  // حذف الصور أولاً

  await pool.query('DELETE FROM Menu_Images WHERE item_id = ?', [item_id]);
  
  // حذف الصنف
  
  const deleteQuery = 'DELETE FROM Menu_Items WHERE item_id = ?';
  const [result] = await pool.query(deleteQuery, [item_id]);
  
  return result;
};

export { getAllItemsByCategory, getItemById, createItem, updateItem, deleteItem };