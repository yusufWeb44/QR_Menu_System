// backend/models/restaurantAdminModel.ts
import pool from '../config/database';

/**
 * الحصول على جميع admins لـ branch معين
 */
export async function getAdminsByBranch(branch_id: number) {
  try {
    const query = 'SELECT * FROM Restaurant_Admins WHERE branch_id = ?';
    const [rows] = await pool.query(query, [branch_id]);
    return rows;
  } catch (error) {
    console.error('Error fetching admins:', error);
    throw error;
  }
}

/**
 * الحصول على admin واحد بـ ID
 */
export async function getAdminById(admin_id: number) {
  try {
    const query = 'SELECT * FROM Restaurant_Admins WHERE admin_id = ?';
    const [rows] = await pool.query(query, [admin_id]);
    return rows[0] || null;
  } catch (error) {
    console.error('Error fetching admin:', error);
    throw error;
  }
}

/**
 * إضافة admin جديد
 */
export async function createAdmin(data: any) {
  try {
    const query = `
      INSERT INTO Restaurant_Admins (branch_id, admin_name, email, password, password_expires_at, status)
      VALUES (?, ?, ?, ?, ?, 'active')
    `;
    const [result] = await pool.query(query, [
      data.branch_id,
      data.admin_name,
      data.email,
      data.password,
      data.password_expires_at
    ]);
    return result;
  } catch (error) {
    console.error('Error creating admin:', error);
    throw error;
  }
}

/**
 * تحديث admin
 */
export async function updateAdmin(admin_id: number, data: any) {
  try {
    const query = `
      UPDATE Restaurant_Admins 
      SET admin_name = ?, email = ?, password = ?
      WHERE admin_id = ?
    `;
    await pool.query(query, [data.admin_name, data.email, data.password, admin_id]);
    return { message: 'Admin updated successfully' };
  } catch (error) {
    console.error('Error updating admin:', error);
    throw error;
  }
}

/**
 * حذف admin
 */
export async function deleteAdmin(admin_id: number) {
  try {
    const query = 'DELETE FROM Restaurant_Admins WHERE admin_id = ?';
    await pool.query(query, [admin_id]);
    return { message: 'Admin deleted successfully' };
  } catch (error) {
    console.error('Error deleting admin:', error);
    throw error;
  }
}

/**
 * تحديث status الـ admin
 */
export async function updateAdminStatus(admin_id: number, status: string) {
  try {
    const query = 'UPDATE Restaurant_Admins SET status = ? WHERE admin_id = ?';
    await pool.query(query, [status, admin_id]);
    return { message: 'Admin status updated' };
  } catch (error) {
    console.error('Error updating admin status:', error);
    throw error;
  }
}

/**
 * تجديد كلمة المرور (تحديث الـ expiry)
 */
export async function renewAdminPassword(admin_id: number, newPassword: string, expiryDate: Date) {
  try {
    const query = `
      UPDATE Restaurant_Admins 
      SET password = ?, password_expires_at = ?
      WHERE admin_id = ?
    `;
    await pool.query(query, [newPassword, expiryDate, admin_id]);
    return { message: 'Password renewed' };
  } catch (error) {
    console.error('Error renewing password:', error);
    throw error;
  }
}