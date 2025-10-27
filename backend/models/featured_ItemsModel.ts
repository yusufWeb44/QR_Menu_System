// backend/models/featuredItemsModel.ts
import pool from '../config/database';

// ============================
// Get all Featured Items
// ============================
async function getAllFeaturedItems() {
    const [rows] = await pool.query('SELECT * FROM Featured_Items');
    return rows;
}

// ============================
// Get Featured Items by Branch ID
// ============================
async function getFeaturedItemsByBranchId(branch_id: number) {
    const [rows] = await pool.query(
        'SELECT * FROM Featured_Items WHERE branch_id = ?',
        [branch_id]
    );
    return rows;
}

// ============================
// Get Featured Item by ID
// ============================
async function getFeaturedItemById(featured_id: number) {
    const [rows] = await pool.query(
        'SELECT * FROM Featured_Items WHERE featured_id = ?',
        [featured_id]
    );
    return rows[0];
}

// ============================
// Create a new Featured Item
// ============================
async function createFeaturedItem(data: { branch_id: number; item_id: number }) {
    const [result] = await pool.query(
        'INSERT INTO Featured_Items (branch_id, item_id, created_at) VALUES (?, ?, NOW())',
        [data.branch_id, data.item_id]
    );
    return { success: result.affectedRows > 0 };
}

// ============================
// Delete a Featured Item by ID
// ============================
async function deleteFeaturedItemById(featured_id: number) {
    const [result] = await pool.query(
        'DELETE FROM Featured_Items WHERE featured_id = ?',
        [featured_id]
    );
    return { success: result.affectedRows > 0 };
}

// ============================
// Delete Featured Items by Branch ID
// ============================
async function deleteFeaturedItemsByBranchId(branch_id: number) {
    const [result] = await pool.query(
        'DELETE FROM Featured_Items WHERE branch_id = ?',
        [branch_id]
    );
    return { success: result.affectedRows > 0 };
}

// ============================
// Exporting all functions
// ============================
export {
    getAllFeaturedItems,
    getFeaturedItemsByBranchId,
    getFeaturedItemById,
    createFeaturedItem,
    deleteFeaturedItemById,
    deleteFeaturedItemsByBranchId
};