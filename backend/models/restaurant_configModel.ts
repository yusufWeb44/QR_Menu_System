// backend/models/restaurant_configModel.ts
import pool from '../config/database';

// Function to get all Restaurant Configurations

async function getAllConfigsByRestaurantId(restaurant_id: number) {
    const [rows] = await pool.query('SELECT * FROM Restaurant_Config WHERE restaurant_id = ?', [restaurant_id]);
    return rows;
}

// Function to update Restaurant Configuration by ID

async function updateConfigById(restaurant_id: number, configData: {background_color: string; background_image: string; restaurant_logo: string;}) {
    const [result] = await pool.query(
        'UPDATE Restaurant_Config SET background_color = ?, background_image = ?, restaurant_logo = ? WHERE restaurant_id = ?',
        [configData.background_color, configData.background_image, configData.restaurant_logo, restaurant_id]
    );
    return { success: result.affectedRows > 0 };
}

// exporting all functions
export {
    getAllConfigsByRestaurantId,
    updateConfigById
};