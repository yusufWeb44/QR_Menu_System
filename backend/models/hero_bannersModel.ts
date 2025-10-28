// backend/models/hero_bannersModel.ts
import pool from '../config/database';

// Function to get all Restaurant Hero Banners

async function getAllRestaurantHeroBanners(restaurant_id: number) {
    const [rows] = await pool.query('SELECT * FROM Hero_Banners WHERE restaurant_id = ?', [restaurant_id]);
    return rows;
}

// Function to get a Hero Banner by ID

async function getHeroBannerById(banner_id: number) {
    const [rows] = await pool.query('SELECT * FROM Hero_Banners WHERE banner_id = ?', [banner_id]);
    return rows[0];
}

// Function to create a new Hero Banner

async function createHeroBanner(bannerData: {
    restaurant_id: number;
    banner_image_url: string;
    description: string;
    title: string;
    display_order: number;
}) {
    const [result] = await pool.query(
        'INSERT INTO Hero_Banners (restaurant_id, banner_image_url, description, title, display_order) VALUES (?, ?, ?, ?, ?)',
        [bannerData.restaurant_id, bannerData.banner_image_url, bannerData.description, bannerData.title, bannerData.display_order]
    );
    return { success: result.affectedRows > 0 };
}

// Function to update a Hero Banner by ID

async function updateHeroBannerById(
    restaurant_id: number,
    banner_id: number,
    bannerData: {
        banner_image_url: string;
        description: string;
        title: string;
        display_order: number;
    }
) {
    const [result] = await pool.query(
        `UPDATE Hero_Banners
         SET banner_image_url = ?, description = ?, title = ?, display_order = ?
         WHERE banner_id = ? AND restaurant_id = ?`,
        [bannerData.banner_image_url, bannerData.description, bannerData.title, bannerData.display_order, banner_id, restaurant_id]
    );
    return { success: result.affectedRows > 0 };
}

// Function to delete a Hero Banner by ID

async function deleteHeroBannerById(banner_id: number, restaurant_id: number) {
    const [result] = await pool.query('DELETE FROM Hero_Banners WHERE banner_id = ? AND restaurant_id = ?', [banner_id, restaurant_id]);
    return { success: result.affectedRows > 0 };
}

// exporting all functions
export {
    getAllRestaurantHeroBanners,
    getHeroBannerById,
    createHeroBanner,
    updateHeroBannerById,
    deleteHeroBannerById
};