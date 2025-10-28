// backend/controllers/restaurantAdminController.ts
import { Request, Response } from 'express';
import {
  getAdminsByBranch,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  updateAdminStatus,
  renewAdminPassword
} from '../models/restaurantAdminModel';

/**
 * الحصول على جميع admins لـ branch
 * GET /api/branches/:branch_id/admins
 */
export async function getAllAdmins(req: Request, res: Response) {
  try {
    const branch_id = Number(req.params.branch_id);
    const admins = await getAdminsByBranch(branch_id);
    res.status(200).json(admins);
  } catch (error) {
    console.error('Error fetching admins:', error);
    res.status(500).json({ message: 'Error fetching admins' });
  }
}

/**
 * إضافة admin جديد
 * POST /api/admins
 */
export async function createNewAdmin(req: Request, res: Response) {
  try {
    const { branch_id, admin_name, email, password } = req.body;

    if (!branch_id || !admin_name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // حساب تاريخ انتهاء الكلمة (30 يوم)
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);

    const result = await createAdmin({
      branch_id,
      admin_name,
      email,
      password,
      password_expires_at: expiryDate
    });

    res.status(201).json({
      message: 'Admin created successfully',
      admin_id: result.insertId
    });
  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(500).json({ message: 'Error creating admin' });
  }
}

/**
 * تحديث admin
 * PUT /api/admins/:admin_id
 */
export async function updateAdminInfo(req: Request, res: Response) {
  try {
    const admin_id = Number(req.params.admin_id);
    const { admin_name, email, password } = req.body;

    const admin = await getAdminById(admin_id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    await updateAdmin(admin_id, { admin_name, email, password });
    res.status(200).json({ message: 'Admin updated successfully' });
  } catch (error) {
    console.error('Error updating admin:', error);
    res.status(500).json({ message: 'Error updating admin' });
  }
}

/**
 * تفعيل/تعطيل admin
 * PATCH /api/admins/:admin_id/status
 */
export async function changeAdminStatus(req: Request, res: Response) {
  try {
    const admin_id = Number(req.params.admin_id);
    const { status } = req.body;

    if (!['active', 'inactive'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    await updateAdminStatus(admin_id, status);
    res.status(200).json({ message: 'Admin status updated' });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ message: 'Error updating status' });
  }
}

/**
 * حذف admin
 * DELETE /api/admins/:admin_id
 */
export async function deleteAdminCont(req: Request, res: Response) {
  try {
    const admin_id = Number(req.params.admin_id);

    const admin = await getAdminById(admin_id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    await deleteAdmin(admin_id);
    res.status(200).json({ message: 'Admin deleted successfully' });
  } catch (error) {
    console.error('Error deleting admin:', error);
    res.status(500).json({ message: 'Error deleting admin' });
  }
}

/**
 * تجديد كلمة المرور
 * POST /api/admins/:admin_id/renew-password
 */
export async function renewPassword(req: Request, res: Response) {
  try {
    const admin_id = Number(req.params.admin_id);
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({ message: 'New password is required' });
    }

    // حساب تاريخ انتهاء الكلمة الجديدة (30 يوم)
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);

    await renewAdminPassword(admin_id, newPassword, expiryDate);
    res.status(200).json({ message: 'Password renewed successfully' });
  } catch (error) {
    console.error('Error renewing password:', error);
    res.status(500).json({ message: 'Error renewing password' });
  }
}