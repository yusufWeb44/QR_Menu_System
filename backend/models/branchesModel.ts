// backend/models/branchesModel.ts
// ============================================
import pool from '../config/database';

// Get all Restaurant Branches
async function getAllBranchesByRestaurantId(restaurant_id: number) {
    const [rows] = await pool.query('SELECT * FROM BRANCHES WHERE restaurant_id = ? ORDER BY branch_id', [restaurant_id]);
    return rows;
}

// Get all Branches by Restaurant Slug قد لا نتسخدمها يمكننا جلب بينات المطعم من الرابط
async function getAllBranchesByRestaurantSlug(restaurant_slug: string) {
    const [rows] = await pool.query(
        `SELECT b.* 
        FROM BRANCHES b
        JOIN RESTAURANTS r ON b.restaurant_id = r.restaurant_id
        WHERE r.restaurant_slug = ?
        ORDER BY b.branch_id`,
        [restaurant_slug]
    );
    return rows;
}

// Get branch by Branch Name
async function getBranchByName(branch_name: string) {
    const [rows] = await pool.query('SELECT * FROM BRANCHES WHERE branch_name = ?', [branch_name]);
    return rows[0];
}

// Get a Branch by ID
async function getBranchById(branch_id: number) {
    const [rows] = await pool.query('SELECT * FROM BRANCHES WHERE branch_id = ?', [branch_id]);
    return rows[0];
}

async function getBranchBySlugAndId(restaurant_slug: string, branch_id: number) {
    const [rows] = await pool.query(
        `SELECT 
            b.branch_id,
            b.branch_name,
            b.branch_address,
            b.branch_phone,
            b.branch_work_days,
            r.restaurant_id,
            r.restaurant_name,
            r.restaurant_slug,
            r.restaurant_description,
            r.restaurant_email,
            r.restaurant_phone AS restaurant_main_phone,
            rc.restaurant_logo AS logo_url,
            rc.background_color,
            rc.background_image
        FROM BRANCHES b
        JOIN RESTAURANTS r ON b.restaurant_id = r.restaurant_id
        LEFT JOIN RESTAURANT_CONFIG rc ON r.restaurant_id = rc.restaurant_id
        WHERE r.restaurant_slug = ? AND b.branch_id = ?`,
        [restaurant_slug, branch_id]
    );

    // إرجاع كائن موحّد يسهل استهلاكه من الـ Frontend
    if (rows.length === 0) return null;

    const data = rows[0];

    return {
        branch_id: data.branch_id,
        branch_name: data.branch_name,
        branch_address: data.branch_address,
        branch_phone: data.branch_phone,
        branch_work_days: data.branch_work_days,
        restaurant_id: data.restaurant_id,
        restaurant_name: data.restaurant_name,
        restaurant_slug: data.restaurant_slug,
        restaurant_description: data.restaurant_description,
        restaurant_email: data.restaurant_email,
        restaurant_main_phone: data.restaurant_main_phone,
        logo_url: data.logo_url,
        background_color: data.background_color,
        background_image: data.background_image
    };
}

// Verify Branch belongs to Restaurant
async function verifyBranchBelongsToRestaurant(
    restaurant_slug: string, 
    branch_id: number
): Promise<boolean> {
    const [rows] = await pool.query(
        `SELECT COUNT(*) as count
        FROM BRANCHES b
        JOIN RESTAURANTS r ON b.restaurant_id = r.restaurant_id
        WHERE r.restaurant_slug = ? AND b.branch_id = ?`,
        [restaurant_slug, branch_id]
    );
    return rows[0].count > 0;
}

// Create a new Branch
async function createBranch(branchData: {
    restaurant_id: number;
    branch_name: string;
    branch_address?: string;
    branch_phone?: string;
    branch_work_days?: string;
}) {
    const [result] = await pool.query(
        'INSERT INTO BRANCHES (restaurant_id, branch_name, branch_address, branch_phone, branch_work_days, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
        [
            branchData.restaurant_id,
            branchData.branch_name,
            branchData.branch_address || null,
            branchData.branch_phone || null,
            branchData.branch_work_days || null
        ]
    );
    return { 
        success: result.affectedRows > 0,
        branch_id: result.insertId
    };
}

// Delete a Branch by ID
async function deleteBranchById(branch_id: number) {
    const [result] = await pool.query('DELETE FROM BRANCHES WHERE branch_id = ?', [branch_id]);
    return { success: result.affectedRows > 0 };
}

// Update Branch name by ID
async function updateBranchNameById(branch_id: number, newName: string) {
    const [result] = await pool.query('UPDATE BRANCHES SET branch_name = ? WHERE branch_id = ?', [newName, branch_id]);
    return { success: result.affectedRows > 0 };
}

// Update Branch address by ID
async function updateBranchAddressById(branch_id: number, newAddress: string) {
    const [result] = await pool.query('UPDATE BRANCHES SET branch_address = ? WHERE branch_id = ?', [newAddress, branch_id]);
    return { success: result.affectedRows > 0 };
}

// Update Branch phone by ID
async function updateBranchPhoneById(branch_id: number, newPhone: string) {
    const [result] = await pool.query('UPDATE BRANCHES SET branch_phone = ? WHERE branch_id = ?', [newPhone, branch_id]);
    return { success: result.affectedRows > 0 };
}

// Update Branch work days by ID
async function updateBranchWorkDaysById(branch_id: number, workDays: string) {
    const [result] = await pool.query('UPDATE BRANCHES SET branch_work_days = ? WHERE branch_id = ?', [workDays, branch_id]);
    return { success: result.affectedRows > 0 };
}

export {
    getAllBranchesByRestaurantId,
    getAllBranchesByRestaurantSlug,
    getBranchByName,
    getBranchById,
    getBranchBySlugAndId,
    verifyBranchBelongsToRestaurant,
    createBranch,
    deleteBranchById,
    updateBranchNameById,
    updateBranchAddressById,
    updateBranchPhoneById,
    updateBranchWorkDaysById
};