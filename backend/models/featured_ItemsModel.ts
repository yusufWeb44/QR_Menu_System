// backend/models/featuredItemsModel.ts
// ============================================
import pool from '../config/database';

// Get all Featured Items
async function getAllFeaturedItems() {
    const [rows] = await pool.query('SELECT * FROM FEATURED_ITEMS ORDER BY created_at DESC');
    return rows;
}

// Get Featured Items by Branch ID
async function getFeaturedItemsByBranchId(branch_id: number) {
    const [rows] = await pool.query(
        `SELECT 
            fi.*,
            mi.item_name,
            mi.item_description,
            mi.item_price,
            mi.item_image,
            mi.item_discount
        FROM FEATURED_ITEMS fi
        JOIN MENU_ITEMS mi ON fi.item_id = mi.item_id
        WHERE fi.branch_id = ?
        ORDER BY fi.created_at DESC`,
        [branch_id]
    );
    return rows;
}

// Get Featured Items by Restaurant Slug and Branch ID قد لا نتسخدمها يمكننا جلب بينات المطعم من الرابط
async function getFeaturedItemsBySlugAndBranchId(restaurant_slug: string, branch_id: number) {
    const [rows] = await pool.query(
        `SELECT 
            fi.*,
            mi.item_name,
            mi.item_description,
            mi.item_price,
            mi.item_image,
            mi.item_discount,
            (mi.item_price - COALESCE(mi.item_discount, 0)) as final_price
        FROM FEATURED_ITEMS fi
        JOIN MENU_ITEMS mi ON fi.item_id = mi.item_id
        JOIN MENU_CATEGORIES mc ON mi.category_id = mc.category_id
        JOIN BRANCHES b ON mc.branch_id = b.branch_id
        JOIN RESTAURANTS r ON b.restaurant_id = r.restaurant_id
        WHERE r.restaurant_slug = ? AND b.branch_id = ?
        ORDER BY fi.created_at DESC`,
        [restaurant_slug, branch_id]
    );
    return rows;
}

// Get Featured Item by ID
async function getFeaturedItemById(featured_id: number) {
    const [rows] = await pool.query('SELECT * FROM FEATURED_ITEMS WHERE featured_id = ?', [featured_id]);
    return rows[0];
}

// Create a new Featured Item
async function createFeaturedItem(data: { branch_id: number; item_id: number }) {
    try {
        const [result] = await pool.query(
            'INSERT INTO FEATURED_ITEMS (branch_id, item_id, created_at) VALUES (?, ?, NOW())',
            [data.branch_id, data.item_id]
        );
        return { 
            success: result.affectedRows > 0,
            featured_id: result.insertId
        };
    } catch (error: any) {
        if (error.code === 'ER_DUP_ENTRY') {
            return { success: false, message: 'This item is already featured' };
        }
        throw error;
    }
}

// Delete a Featured Item by ID
async function deleteFeaturedItemById(featured_id: number) {
    const [result] = await pool.query('DELETE FROM FEATURED_ITEMS WHERE featured_id = ?', [featured_id]);
    return { success: result.affectedRows > 0 };
}

// Delete Featured Items by Branch ID
async function deleteFeaturedItemsByBranchId(branch_id: number) {
    const [result] = await pool.query('DELETE FROM FEATURED_ITEMS WHERE branch_id = ?', [branch_id]);
    return { success: result.affectedRows > 0 };
}

export {
    getAllFeaturedItems,
    getFeaturedItemsByBranchId,
    getFeaturedItemsBySlugAndBranchId,
    getFeaturedItemById,
    createFeaturedItem,
    deleteFeaturedItemById,
    deleteFeaturedItemsByBranchId
};