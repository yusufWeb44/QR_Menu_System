// backend/models/menu_itemsModel.ts
// ============================================
import pool from '../config/database';

// Get all Items by Category
const getAllItemsByCategory = async (category_id: number) => {
    const query = 'SELECT * FROM MENU_ITEMS WHERE category_id = ? ORDER BY item_id';
    const [items] = await pool.query(query, [category_id]);
    return items;
};

// Get Item by ID
const getItemById = async (item_id: number) => {
    const query = 'SELECT * FROM MENU_ITEMS WHERE item_id = ?';
    const [item] = await pool.query(query, [item_id]);
    
    if (!item || item.length === 0) {
        throw new Error('Item not found');
    }
    
    return item[0];
};

// Create Item
const createItem = async (itemData: {
    category_id: number;
    item_name: string;
    item_description: string;
    item_price: number;
    item_image?: string;
    item_discount?: number;
}) => {
    const query = 'INSERT INTO MENU_ITEMS (category_id, item_name, item_description, item_price, item_image, item_discount, is_active, created_at) VALUES (?, ?, ?, ?, ?, ?, true, NOW())';
    const [result] = await pool.query(query, [
        itemData.category_id,
        itemData.item_name,
        itemData.item_description,
        itemData.item_price,
        itemData.item_image || null,
        itemData.item_discount || 0
    ]);
    return result;
};

// Update Item
const updateItem = async (
    item_id: number,
    updateData: {
        item_name?: string;
        item_description?: string;
        item_price?: number;
        item_discount?: number;
        is_active?: boolean;
        item_image?: string;
    }
) => {
    await getItemById(item_id);
    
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
    
    if (updateData.item_discount !== undefined) {
        updates.push('item_discount = ?');
        values.push(updateData.item_discount);
    }
    
    if (updateData.item_image !== undefined) {
        updates.push('item_image = ?');
        values.push(updateData.item_image);
    }
    
    if (updateData.is_active !== undefined) {
        updates.push('is_active = ?');
        values.push(updateData.is_active);
    }
    
    if (updates.length === 0) {
        throw new Error('No fields to update');
    }
    
    values.push(item_id);
    
    const query = `UPDATE MENU_ITEMS SET ${updates.join(', ')} WHERE item_id = ?`;
    const [result] = await pool.query(query, values);
    
    return result;
};

// Delete Item
const deleteItem = async (item_id: number) => {
    await getItemById(item_id);
    
    await pool.query('DELETE FROM Menu_Images WHERE item_id = ?', [item_id]);
    
    const deleteQuery = 'DELETE FROM MENU_ITEMS WHERE item_id = ?';
    const [result] = await pool.query(deleteQuery, [item_id]);
    
    return result;
};

export { getAllItemsByCategory, getItemById, createItem, updateItem, deleteItem };