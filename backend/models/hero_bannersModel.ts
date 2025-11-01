// backend/models/hero_bannersModel.ts
// ============================================
import pool from '../config/database';

// Get all Restaurant Hero Banners
async function getAllRestaurantHeroBanners(restaurant_id: number) {
    const [rows] = await pool.query(
        'SELECT * FROM HERO_BANNERS WHERE restaurant_id = ? ORDER BY display_order',
        [restaurant_id]
    );
    return rows;
}

// Get Hero Banners by Restaurant Slug قد لا نتسخدمها يمكننا جلب بينات المطعم من الرابط
async function getHeroBannersByRestaurantSlug(restaurant_slug: string) {
    const [rows] = await pool.query(
        `SELECT hb.* 
        FROM HERO_BANNERS hb
        JOIN RESTAURANTS r ON hb.restaurant_id = r.restaurant_id
        WHERE r.restaurant_slug = ?
        ORDER BY hb.display_order`,
        [restaurant_slug]
    );
    return rows;
}

// Get a Hero Banner by ID
async function getHeroBannerById(banner_id: number) {
    const [rows] = await pool.query('SELECT * FROM HERO_BANNERS WHERE banner_id = ?', [banner_id]);
    return rows[0];
}

// Create a new Hero Banner
async function createHeroBanner(bannerData: {
    restaurant_id: number;
    banner_image_url: string;
    description: string;
    title: string;
    display_order: number;
}) {
    const [result] = await pool.query(
        'INSERT INTO HERO_BANNERS (restaurant_id, banner_image_url, description, title, display_order) VALUES (?, ?, ?, ?, ?)',
        [bannerData.restaurant_id, bannerData.banner_image_url, bannerData.description, bannerData.title, bannerData.display_order]
    );
    return { success: result.affectedRows > 0, banner_id: result.insertId };
}

// Update a Hero Banner by ID
async function updateHeroBannerById(
    restaurant_id: number,
    banner_id: number,
    bannerData: {
        banner_image_url?: string;
        description?: string;
        title?: string;
        display_order?: number;
    }
) {
    const updates: string[] = [];
    const values: any[] = [];
    
    if (bannerData.banner_image_url !== undefined) {
        updates.push('banner_image_url = ?');
        values.push(bannerData.banner_image_url);
    }
    if (bannerData.description !== undefined) {
        updates.push('description = ?');
        values.push(bannerData.description);
    }
    if (bannerData.title !== undefined) {
        updates.push('title = ?');
        values.push(bannerData.title);
    }
    if (bannerData.display_order !== undefined) {
        updates.push('display_order = ?');
        values.push(bannerData.display_order);
    }
    
    if (updates.length === 0) {
        return { success: false, message: 'No fields to update' };
    }
    
    values.push(banner_id, restaurant_id);
    
    const [result] = await pool.query(
        `UPDATE HERO_BANNERS SET ${updates.join(', ')} WHERE banner_id = ? AND restaurant_id = ?`,
        values
    );
    return { success: result.affectedRows > 0 };
}

// Delete a Hero Banner by ID
async function deleteHeroBannerById(banner_id: number, restaurant_id: number) {
    const [result] = await pool.query(
        'DELETE FROM HERO_BANNERS WHERE banner_id = ? AND restaurant_id = ?',
        [banner_id, restaurant_id]
    );
    return { success: result.affectedRows > 0 };
}

export {
    getAllRestaurantHeroBanners,
    getHeroBannersByRestaurantSlug,
    getHeroBannerById,
    createHeroBanner,
    updateHeroBannerById,
    deleteHeroBannerById
};