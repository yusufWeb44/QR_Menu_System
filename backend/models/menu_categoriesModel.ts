// backend/models/menu_categoriesModel.ts
import pool from '../config/database';

// هاد بجيب كل التصنيفات للمطعم

const getAllCategories = async (branch_id: number) => {
  const query = 'SELECT * FROM Menu_Categories WHERE branch_id = ?';
  const [categories] = await pool.query(query, [branch_id]);
  return categories;
};

const getCategoryById = async (branch_id: number, categoryId: number) => {
  const query = 'SELECT * FROM Menu_Categories WHERE category_id = ? AND branch_id = ?';
  const [category] = await pool.query(query, [categoryId, branch_id]);
  
  if (!category || category.length === 0) {
    throw new Error('Category not found');
  }
  
  return category[0];
};

const createCategory = async (categoryData: {
  branch_id: number;
  category_name: string;
  category_image?: string | null;
}) => {
  const query = 'INSERT INTO Menu_Categories (branch_id, category_name, category_image) VALUES (?, ?, ?)';
  const [result] = await pool.query(query, [
    categoryData.branch_id,
    categoryData.category_name,
    categoryData.category_image || null
  ]);
  return result;
};

// تحديث الصنف

const updateCategory = async (
  branch_id: number,
  categoryId: number,
  updateData: {
    category_name?: string;
    category_image?: string | null;
  }
) => {
  // تأكد إن التصنيف ينتمي للمطعم

  const checkQuery = 'SELECT * FROM Menu_Categories WHERE category_id = ? AND branch_id = ?';
  const [existing] = await pool.query(checkQuery, [categoryId, branch_id]);
  
  if (!existing || existing.length === 0) {
    throw new Error('Category not found for this restaurant');
  }
  
  // بناء الـ query حسب البيانات المُرسلة

  const updates: string[] = [];
  const values: any[] = [];
  
  if (updateData.category_name !== undefined) {
    updates.push('category_name = ?');
    values.push(updateData.category_name);
  }
  
  if (updateData.category_image !== undefined) {
    updates.push('category_image = ?');
    values.push(updateData.category_image || null);
  }
  
  if (updates.length === 0) {
    throw new Error('No fields to update');
  }
  
  values.push(categoryId);
  
  const query = `UPDATE Menu_Categories SET ${updates.join(', ')} WHERE category_id = ?`;
  const [result] = await pool.query(query, values);
  
  return result;
};

// حذف صنف

const deleteCategory = async (branch_id: number, categoryId: number) => {

  const checkQuery = 'SELECT * FROM Menu_Categories WHERE category_id = ? AND branch_id = ?';
  const [existing] = await pool.query(checkQuery, [categoryId, branch_id]);
  
  if (!existing || existing.length === 0) {
    throw new Error('Category not found for this restaurant');
  }
  
  // حذف الصور أولاً

  const itemsQuery = 'SELECT item_id FROM Menu_Items WHERE category_id = ?';
  const [items] = await pool.query(itemsQuery, [categoryId]);
  
  for (const item of items as any[]) {
    await pool.query('DELETE FROM Menu_Images WHERE item_id = ?', [item.item_id]);
  }
  
  // حذف الأصناف

  await pool.query('DELETE FROM Menu_Items WHERE category_id = ?', [categoryId]);
  
  // حذف التصنيف
  const deleteQuery = 'DELETE FROM Menu_Categories WHERE category_id = ?';
  const [result] = await pool.query(deleteQuery, [categoryId]);
  
  return result;
};

export {
   getAllCategories, 
   getCategoryById, 
   createCategory, 
   updateCategory, 
   deleteCategory 
  };