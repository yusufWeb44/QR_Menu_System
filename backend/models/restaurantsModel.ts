// backend/models/restaurantsModel.ts
import pool from '../config/database';
import { createSlug } from '../utils/slugify';

// Get all Restaurants
async function getAllRestaurants() {
    const [rows] = await pool.query('SELECT * FROM RESTAURANTS ORDER BY created_at DESC');
    return rows;
}

// Get Restaurant by ID
async function getRestaurantById(restaurant_id: number) {
    const [rows] = await pool.query('SELECT * FROM RESTAURANTS WHERE restaurant_id = ?', [restaurant_id]);
    return rows[0];
}

// Get Restaurant by Name
async function getRestaurantByName(restaurant_name: string) {
    const [rows] = await pool.query('SELECT * FROM RESTAURANTS WHERE restaurant_name = ?', [restaurant_name]);
    return rows[0];
}

// Get Restaurant by Slug قد لا نتسخدمها يمكننا جلب بينات المطعم من الرابط
async function getRestaurantBySlug(slug: string) {
    const [rows] = await pool.query('SELECT * FROM RESTAURANTS WHERE restaurant_slug = ?', [slug]);
    return rows[0];
}

// Get Restaurant with Config by Slug
async function getRestaurantWithConfigBySlug(slug: string) {
    const [rows] = await pool.query(
        `SELECT 
            r.*,
            rc.restaurant_logo,
            rc.background_color,
            rc.background_image
        FROM RESTAURANTS r
        LEFT JOIN RESTAURANT_CONFIG rc ON r.restaurant_id = rc.restaurant_id
        WHERE r.restaurant_slug = ?`,
        [slug]
    );
    return rows[0];
}

// Get Restaurant basics info by restaurant_id
async function getRestaurantBasicInfo(restaurant_id: number) {
    const [rows] = await pool.query(
        'SELECT restaurant_name, restaurant_phone, restaurant_email, restaurant_description, restaurant_slug FROM RESTAURANTS WHERE restaurant_id = ?',
        [restaurant_id]
    );
    return rows[0];
}

// Create Restaurant with auto-generated slug
async function createRestaurant(restaurantData: {
    restaurant_name: string;
    restaurant_phone: string;
    restaurant_email: string;
    restaurant_description: string;
}) {
    // Generate slug from restaurant name
    let slug = createSlug(restaurantData.restaurant_name);
    
    // Check if slug already exists
    const existingRestaurant = await getRestaurantBySlug(slug);
    if (existingRestaurant) {
        // If slug exists, append a timestamp
        const timestamp = Date.now();
        slug = `${slug}-${timestamp}`;
    }
    
    const [result] = await pool.query(
        'INSERT INTO RESTAURANTS (restaurant_name, restaurant_slug, restaurant_phone, restaurant_email, restaurant_description, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
        [restaurantData.restaurant_name, slug, restaurantData.restaurant_phone, restaurantData.restaurant_email, restaurantData.restaurant_description]
    );
    
    return { 
        success: result.affectedRows > 0, 
        restaurant_id: result.insertId,
        restaurant_slug: slug
    };
}

// Update Restaurant by ID
async function updateRestaurantById(
    id: number,
    restaurantData: {
        restaurant_name?: string;
        restaurant_phone?: string;
        restaurant_email?: string;
        restaurant_description?: string;
    }
) {
    const updates: string[] = [];
    const values: any[] = [];
    
    if (restaurantData.restaurant_name !== undefined) {
        updates.push('restaurant_name = ?');
        values.push(restaurantData.restaurant_name);
        
        // Update slug if name changes
        const newSlug = createSlug(restaurantData.restaurant_name);
        updates.push('restaurant_slug = ?');
        values.push(newSlug);
    }
    
    if (restaurantData.restaurant_phone !== undefined) {
        updates.push('restaurant_phone = ?');
        values.push(restaurantData.restaurant_phone);
    }
    
    if (restaurantData.restaurant_email !== undefined) {
        updates.push('restaurant_email = ?');
        values.push(restaurantData.restaurant_email);
    }
    
    if (restaurantData.restaurant_description !== undefined) {
        updates.push('restaurant_description = ?');
        values.push(restaurantData.restaurant_description);
    }
    
    if (updates.length === 0) {
        return { success: false, message: 'No fields to update' };
    }
    
    values.push(id);
    
    const [result] = await pool.query(
        `UPDATE RESTAURANTS SET ${updates.join(', ')} WHERE restaurant_id = ?`,
        values
    );
    return { success: result.affectedRows > 0 };
}

// Delete Restaurant by ID
async function deleteRestaurantById(id: number) {
    const [result] = await pool.query('DELETE FROM RESTAURANTS WHERE restaurant_id = ?', [id]);
    return { success: result.affectedRows > 0 };
}

export {
    getAllRestaurants,
    getRestaurantById,
    getRestaurantByName,
    getRestaurantBySlug,
    getRestaurantWithConfigBySlug,
    getRestaurantBasicInfo,
    createRestaurant,
    deleteRestaurantById,
    updateRestaurantById
};
