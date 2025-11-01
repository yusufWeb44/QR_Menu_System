// backend/models/menu_categoriesModel.ts
// ============================================
import pool from '../config/database';

// Get all Categories by Branch ID
const getAllCategories = async (branch_id: number) => {
    const query = 'SELECT * FROM MENU_CATEGORIES WHERE branch_id = ? ORDER BY category_id';
    const [categories] = await pool.query(query, [branch_id]);
    return categories;
};

// Get Categories by Restaurant Slug and Branch ID قد لا نتسخدمها يمكننا جلب بينات المطعم من الرابط
const getCategoriesBySlugAndBranchId = async (restaurant_slug: string, branch_id: number) => {
    const query = `
        SELECT mc.* 
        FROM MENU_CATEGORIES mc
        JOIN BRANCHES b ON mc.branch_id = b.branch_id
        JOIN RESTAURANTS r ON b.restaurant_id = r.restaurant_id
        WHERE r.restaurant_slug = ? AND mc.branch_id = ?
        ORDER BY mc.category_id`;
    const [categories] = await pool.query(query, [restaurant_slug, branch_id]);
    return categories;
};

// Get Category by ID
const getCategoryById = async (branch_id: number, categoryId: number) => {
    const query = 'SELECT * FROM MENU_CATEGORIES WHERE category_id = ? AND branch_id = ?';
    const [category] = await pool.query(query, [categoryId, branch_id]);
    
    if (!category || category.length === 0) {
        throw new Error('Category not found');
    }
    
    return category[0];
};

// Create Category
const createCategory = async (categoryData: {
    branch_id: number;
    category_name: string;
    category_image?: string | null;
}) => {
    const query = 'INSERT INTO MENU_CATEGORIES (branch_id, category_name, category_image) VALUES (?, ?, ?)';
    const [result] = await pool.query(query, [
        categoryData.branch_id,
        categoryData.category_name,
        categoryData.category_image || null
    ]);
    return result;
};

// Update Category
const updateCategory = async (
    branch_id: number,
    categoryId: number,
    updateData: {
        category_name?: string;
        category_image?: string | null;
    }
) => {
    const checkQuery = 'SELECT * FROM MENU_CATEGORIES WHERE category_id = ? AND branch_id = ?';
    const [existing] = await pool.query(checkQuery, [categoryId, branch_id]);
    
    if (!existing || existing.length === 0) {
        throw new Error('Category not found for this branch');
    }
    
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
    
    const query = `UPDATE MENU_CATEGORIES SET ${updates.join(', ')} WHERE category_id = ?`;
    const [result] = await pool.query(query, values);
    
    return result;
};

// Delete Category
const deleteCategory = async (branch_id: number, categoryId: number) => {
    const checkQuery = 'SELECT * FROM MENU_CATEGORIES WHERE category_id = ? AND branch_id = ?';
    const [existing] = await pool.query(checkQuery, [categoryId, branch_id]);
    
    if (!existing || existing.length === 0) {
        throw new Error('Category not found for this branch');
    }
    
    const itemsQuery = 'SELECT item_id FROM MENU_ITEMS WHERE category_id = ?';
    const [items] = await pool.query(itemsQuery, [categoryId]);
    
    for (const item of items as any[]) {
        await pool.query('DELETE FROM Menu_Images WHERE item_id = ?', [item.item_id]);
    }
    
    await pool.query('DELETE FROM MENU_ITEMS WHERE category_id = ?', [categoryId]);
    
    const deleteQuery = 'DELETE FROM MENU_CATEGORIES WHERE category_id = ?';
    const [result] = await pool.query(deleteQuery, [categoryId]);
    
    return result;
};

export {
    getAllCategories,
    getCategoriesBySlugAndBranchId,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};