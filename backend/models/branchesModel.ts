// backend/models/branchesModel.ts
import pool from '../config/database';

// Function to get all Restaurant Branches

async function getAllBranchesByRestaurantId(restaurant_id: number) {
    const [rows] = await pool.query('SELECT * FROM Branches WHERE restaurant_id = ?', [restaurant_id]);
    return rows;
}

// Function to get branch by Branch Name

async function getBranchByName(branch_name: string) {
    const [rows] = await pool.query('SELECT * FROM Branches WHERE branch_name = ?', [branch_name]);
    return rows[0];
}

// Function to get a Branch by ID

async function getBranchById(branch_id: number) {
        const  [rows] = await pool.query('SELECT * FROM Branches WHERE branch_id = ?', [branch_id]);
    return rows[0];
}

// Function to create a new Branch

async function createBranch(branchData: 
    {
    restaurant_id: number;
    branch_name: string;
    branch_address: string;
    branch_phone: string;
    password: string;
    }) {
    const [result] = await pool.query(
        'INSERT INTO Branches (restaurant_id, branch_name, branch_address, branch_phone, password_hashed) VALUES (?, ?, ?, ?, ?)',
        [branchData.restaurant_id, branchData.branch_name, branchData.branch_address, branchData.branch_phone, branchData.password]
    );
    return { success: result.affectedRows > 0 };
}

// Function to Delete a Branch by ID

async function deleteBranchById(branch_id: number) {
    const [result] = await pool.query('DELETE FROM Branches WHERE branch_id = ?', [branch_id]);
    return { success: result.affectedRows > 0 };
}


// Function to update Branch Password by ID

async function updateBranchPasswordById(branch_id: number, newPassword: string) {
    const [result] = await pool.query(
        'UPDATE Branches SET password_hashed = ? WHERE branch_id = ?',
        [newPassword, branch_id]
    );
    return { success: result.affectedRows > 0 };
}

// Function to update Branch Phone by ID

async function updateBranchPhoneById(branch_id: number, newPhone: string) {
    const [result] = await pool.query(
        'UPDATE Branches SET branch_phone = ? WHERE branch_id = ?',
        [newPhone, branch_id]
    );
    return { success: result.affectedRows > 0 };
}

// Function to upadte Branch name by ID

async function updateBranchNameById(branch_id: number, newName: string) {
    const [result] = await pool.query(
        'UPDATE Branches SET branch_name = ? WHERE branch_id = ?',
        [newName, branch_id]
    );
    return { success: result.affectedRows > 0 };
}

// Function to update Branch address by ID

async function updateBranchAddressById(branch_id: number, newAddress: string) {
    const [result] = await pool.query(
        'UPDATE Branches SET branch_address = ? WHERE branch_id = ?',
        [newAddress, branch_id]
    );
    return { success: result.affectedRows > 0 };
}

// exporting all functions
export {
    getAllBranchesByRestaurantId,
    getBranchByName,
    getBranchById,
    createBranch,
    deleteBranchById,
    updateBranchPasswordById,
    updateBranchPhoneById,
    updateBranchNameById,
    updateBranchAddressById
};