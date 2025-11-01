import pool from '../config/database';

// Get all Restaurant Configurations
async function getAllConfigsByRestaurantId(restaurant_id: number) {
    const [rows] = await pool.query('SELECT * FROM RESTAURANT_CONFIG WHERE restaurant_id = ?', [restaurant_id]);
    return rows;
}

// Get Restaurant Config by Slug
async function getConfigByRestaurantSlug(restaurant_slug: string) {
    const [rows] = await pool.query(
        `SELECT rc.* 
        FROM RESTAURANT_CONFIG rc
        JOIN RESTAURANTS r ON rc.restaurant_id = r.restaurant_id
        WHERE r.restaurant_slug = ?`,
        [restaurant_slug]
    );
    return rows[0];
}

// Update Restaurant Configuration by ID
async function updateConfigById(restaurant_id: number, configData: {
    background_color?: string;
    background_image?: string;
    restaurant_logo?: string;
}) {
    const updates: string[] = [];
    const values: any[] = [];
    
    if (configData.background_color !== undefined) {
        updates.push('background_color = ?');
        values.push(configData.background_color);
    }
    
    if (configData.background_image !== undefined) {
        updates.push('background_image = ?');
        values.push(configData.background_image);
    }
    
    if (configData.restaurant_logo !== undefined) {
        updates.push('restaurant_logo = ?');
        values.push(configData.restaurant_logo);
    }
    
    if (updates.length === 0) {
        return { success: false, message: 'No fields to update' };
    }
    
    values.push(restaurant_id);
    
    const [result] = await pool.query(
        `UPDATE RESTAURANT_CONFIG SET ${updates.join(', ')} WHERE restaurant_id = ?`,
        values
    );
    return { success: result.affectedRows > 0 };
}

// Create Restaurant Configuration
async function createConfig(restaurant_id: number, configData: {
    background_color?: string;
    background_image?: string;
    restaurant_logo?: string;
}) {
    const [result] = await pool.query(
        'INSERT INTO RESTAURANT_CONFIG (restaurant_id, background_color, background_image, restaurant_logo) VALUES (?, ?, ?, ?)',
        [
            restaurant_id,
            configData.background_color || null,
            configData.background_image || null,
            configData.restaurant_logo || null
        ]
    );
    return { success: result.affectedRows > 0 };
}

export {
    getAllConfigsByRestaurantId,
    getConfigByRestaurantSlug,
    updateConfigById,
    createConfig
};