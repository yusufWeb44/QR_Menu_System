// backend/models/restaurantsModel.ts
import pool from '../config/database';

// Function to get all Restaurants

async function getAllRestaurants() {
    const [rows] = await pool.query('SELECT * FROM Restaurants');
    return rows;
}

// Function to get a Restaurant by ID

async function getRestaurantById(restaurant_id: number) {
    const [rows] = await pool.query('SELECT * FROM Restaurants WHERE restaurant_id = ?', [restaurant_id]);
    return rows[0];
}

// Function to get a Restaurant by Name

async function getRestaurantByName(restaurant_name: string) {
    const [rows] = await pool.query('SELECT * FROM Restaurants WHERE restaurant_name = ?', [restaurant_name]);
    return rows[0];
}

// Function to create a new Restaurant

async function createRestaurant(restaurantData: 
    {
    restaurant_name: string;
    restaurant_phone: string;
    restaurant_email: string;
    restaurant_description: string;
    }
) {
    const [result] = await pool.query(
        'INSERT INTO Restaurants (restaurant_name, restaurant_phone, restaurant_email, restaurant_description) VALUES (?, ?, ?, ?)',
        [restaurantData.restaurant_name, restaurantData.restaurant_phone, restaurantData.restaurant_email, restaurantData.restaurant_description]
    );
    return { success: result.affectedRows > 0 };
}

// Function to Delete a Restaurant by ID

async function deleteRestaurantById(id: number) {
    const [result] = await pool.query('DELETE FROM Restaurants WHERE restaurant_id = ?', [id]);
    return { success: result.affectedRows > 0 };
}

// Function to Update a Restaurant by ID

async function updateRestaurantById(
    id: number,
    restaurantData: {
        restaurant_name: string;
        restaurant_phone: string;
        restaurant_email: string;
        restaurant_description: string;
    }
) {
    const [result] = await pool.query(
        'UPDATE Restaurants SET restaurant_name = ?, restaurant_phone = ?, restaurant_email = ?, restaurant_description = ? WHERE restaurant_id = ?',
        [
            restaurantData.restaurant_name,
            restaurantData.restaurant_phone,
            restaurantData.restaurant_email,
            restaurantData.restaurant_description,
            id
        ]
    );
    return { success: result.affectedRows > 0 };
}

// Function to get Restaurant basics info by restaurant_id

async function getRestaurantBasicInfo(restaurant_id: number) {
    const [rows] = await pool.query(
        'SELECT restaurant_name, restaurant_phone, restaurant_email, restaurant_description FROM Restaurants WHERE restaurant_id = ?',
        [restaurant_id]
    );
    return rows[0];
}

// exporting all functions
export {
    getAllRestaurants,
    getRestaurantById,
    getRestaurantByName,
    createRestaurant,
    deleteRestaurantById,
    updateRestaurantById,
    getRestaurantBasicInfo
};