// backend/models/branchAdminModel.ts
// ============================================
import pool from '../config/database';

/**
 * Get all admins for a specific branch
 */
export async function getAdminsByBranch(branch_id: number) {
    try {
        const query = 'SELECT * FROM BRANCHES_ADMINS WHERE branch_id = ? ORDER BY created_at DESC';
        const [rows] = await pool.query(query, [branch_id]);
        return rows;
    } catch (error) {
        console.error('Error fetching admins:', error);
        throw error;
    }
}

/**
 * Get admins by Restaurant Slug and Branch ID قد لا نتسخدمها يمكننا جلب بينات المطعم من الرابط
 */
export async function getAdminsBySlugAndBranchId(restaurant_slug: string, branch_id: number) {
    try {
        const query = `
            SELECT ba.* 
            FROM BRANCHES_ADMINS ba
            JOIN BRANCHES b ON ba.branch_id = b.branch_id
            JOIN RESTAURANTS r ON b.restaurant_id = r.restaurant_id
            WHERE r.restaurant_slug = ? AND ba.branch_id = ?
            ORDER BY ba.created_at DESC`;
        const [rows] = await pool.query(query, [restaurant_slug, branch_id]);
        return rows;
    } catch (error) {
        console.error('Error fetching admins:', error);
        throw error;
    }
}

/**
 * Get a single admin by ID
 */
export async function getAdminById(admin_id: number) {
    try {
        const query = 'SELECT * FROM BRANCHES_ADMINS WHERE admin_id = ?';
        const [rows] = await pool.query(query, [admin_id]);
        return rows[0] || null;
    } catch (error) {
        console.error('Error fetching admin:', error);
        throw error;
    }
}

/**
 * Get admin by email
 */
export async function getAdminByEmail(email: string) {
    try {
        const query = 'SELECT * FROM BRANCHES_ADMINS WHERE email = ?';
        const [rows] = await pool.query(query, [email]);
        return rows[0] || null;
    } catch (error) {
        console.error('Error fetching admin by email:', error);
        throw error;
    }
}

/**
 * Create a new admin
 */
export async function createAdmin(data: {
    branch_id: number;
    admin_name: string;
    email: string;
    password_hashed: string;
    password_expires_at?: Date;
    status?: string;
}) {
    try {
        const query = `
            INSERT INTO BRANCHES_ADMINS 
            (branch_id, admin_name, email, password_hashed, password_expires_at, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, NOW())
        `;
        const [result] = await pool.query(query, [
            data.branch_id,
            data.admin_name,
            data.email,
            data.password_hashed,
            data.password_expires_at || null,
            data.status || 'active'
        ]);
        return { success: true, admin_id: result.insertId };
    } catch (error: any) {
        if (error.code === 'ER_DUP_ENTRY') {
            return { success: false, message: 'Email already exists' };
        }
        console.error('Error creating admin:', error);
        throw error;
    }
}

/**
 * Update admin
 */
export async function updateAdmin(admin_id: number, data: {
    admin_name?: string;
    email?: string;
    password_hashed?: string;
}) {
    try {
        const updates: string[] = [];
        const values: any[] = [];
        
        if (data.admin_name !== undefined) {
            updates.push('admin_name = ?');
            values.push(data.admin_name);
        }
        
        if (data.email !== undefined) {
            updates.push('email = ?');
            values.push(data.email);
        }
        
        if (data.password_hashed !== undefined) {
            updates.push('password_hashed = ?');
            values.push(data.password_hashed);
        }
        
        if (updates.length === 0) {
            return { success: false, message: 'No fields to update' };
        }
        
        values.push(admin_id);
        
        const query = `UPDATE BRANCHES_ADMINS SET ${updates.join(', ')} WHERE admin_id = ?`;
        await pool.query(query, values);
        
        return { success: true, message: 'Admin updated successfully' };
    } catch (error) {
        console.error('Error updating admin:', error);
        throw error;
    }
}

/**
 * Delete admin
 */
export async function deleteAdmin(admin_id: number) {
    try {
        const query = 'DELETE FROM BRANCHES_ADMINS WHERE admin_id = ?';
        const [result] = await pool.query(query, [admin_id]);
        return { 
            success: result.affectedRows > 0, 
            message: result.affectedRows > 0 ? 'Admin deleted successfully' : 'Admin not found' 
        };
    } catch (error) {
        console.error('Error deleting admin:', error);
        throw error;
    }
}

/**
 * Update admin status
 */
export async function updateAdminStatus(admin_id: number, status: 'active' | 'inactive') {
    try {
        const query = 'UPDATE BRANCHES_ADMINS SET status = ? WHERE admin_id = ?';
        await pool.query(query, [status, admin_id]);
        return { success: true, message: 'Admin status updated' };
    } catch (error) {
        console.error('Error updating admin status:', error);
        throw error;
    }
}

/**
 * Renew admin password
 */
export async function renewAdminPassword(admin_id: number, newPasswordHashed: string, expiryDate: Date) {
    try {
        const query = `
            UPDATE BRANCHES_ADMINS 
            SET password_hashed = ?, password_expires_at = ?
            WHERE admin_id = ?
        `;
        await pool.query(query, [newPasswordHashed, expiryDate, admin_id]);
        return { success: true, message: 'Password renewed' };
    } catch (error) {
        console.error('Error renewing password:', error);
        throw error;
    }
}

/**
 * Check if password is expired
 */
export async function isPasswordExpired(admin_id: number): Promise<boolean> {
    try {
        const query = `
            SELECT password_expires_at 
            FROM BRANCHES_ADMINS 
            WHERE admin_id = ?
        `;
        const [rows] = await pool.query(query, [admin_id]);
        
        if (!rows[0] || !rows[0].password_expires_at) {
            return false; // No expiry date set
        }
        
        const expiryDate = new Date(rows[0].password_expires_at);
        const now = new Date();
        
        return now > expiryDate;
    } catch (error) {
        console.error('Error checking password expiry:', error);
        throw error;
    }
}