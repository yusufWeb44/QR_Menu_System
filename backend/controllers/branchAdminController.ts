// backend/controllers/branchAdminController.ts
// ============================================
import { Request, Response } from 'express';
import {
    getAdminsByBranch,
    getAdminsBySlugAndBranchId,
    getAdminById,
    getAdminByEmail,
    createAdmin,
    updateAdmin,
    deleteAdmin,
    updateAdminStatus,
    renewAdminPassword,
    isPasswordExpired
} from '../models/branchAdminModel';

// Get all Admins by Branch ID
async function getAdminsByBranchCont(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const admins = await getAdminsByBranch(branch_id);
        res.status(200).json(admins);
    } catch (error) {
        console.error('Error fetching admins by branch:', error);
        res.status(500).json({ message: 'Error fetching admins by branch' });
    }
}

// Get Admins by Restaurant Slug and Branch ID
async function getAdminsBySlugAndBranchIdCont(req: Request, res: Response) {
    try {
        const { restaurant_slug, branch_id } = req.params;
        const admins = await getAdminsBySlugAndBranchId(restaurant_slug, Number(branch_id));
        res.status(200).json(admins);
    } catch (error) {
        console.error('Error fetching admins by slug and branch:', error);
        res.status(500).json({ message: 'Error fetching admins by slug and branch' });
    }
}

// Get Admin by ID
async function getAdminByIdCont(req: Request, res: Response) {
    try {
        const admin_id = Number(req.params.admin_id);
        const admin = await getAdminById(admin_id);
        if (admin) {
            res.status(200).json(admin);
        } else {
            res.status(404).json({ message: 'Admin not found' });
        }
    } catch (error) {
        console.error('Error fetching admin by ID:', error);
        res.status(500).json({ message: 'Error fetching admin by ID' });
    }
}

// Get Admin by Email
async function getAdminByEmailCont(req: Request, res: Response) {
    try {
        const email = req.params.email;
        const admin = await getAdminByEmail(email);
        if (admin) {
            res.status(200).json(admin);
        } else {
            res.status(404).json({ message: 'Admin not found' });
        }
    } catch (error) {
        console.error('Error fetching admin by email:', error);
        res.status(500).json({ message: 'Error fetching admin by email' });
    }
}

// Create Admin
async function createAdminCont(req: Request, res: Response) {
    try {
        const { branch_id, admin_name, email, password_hashed, password_expires_at, status } = req.body;
        
        if (!branch_id || !admin_name || !email || !password_hashed) {
            return res.status(400).json({ 
                message: 'Branch ID, admin name, email, and password are required' 
            });
        }
        
        const result = await createAdmin({
            branch_id,
            admin_name,
            email,
            password_hashed,
            password_expires_at,
            status
        });
        
        if (result.success) {
            res.status(201).json({
                success: true,
                message: 'Admin created successfully',
                data: { admin_id: result.admin_id }
            });
        } else {
            res.status(400).json({ message: result.message });
        }
    } catch (error) {
        console.error('Error creating admin:', error);
        res.status(500).json({ message: 'Error creating admin' });
    }
}

// Update Admin
async function updateAdminCont(req: Request, res: Response) {
    try {
        const admin_id = Number(req.params.admin_id);
        const { admin_name, email, password_hashed } = req.body;
        
        const result = await updateAdmin(admin_id, {
            admin_name,
            email,
            password_hashed
        });
        
        if (result.success) {
            res.status(200).json(result);
        } else {
            res.status(400).json({ message: result.message });
        }
    } catch (error) {
        console.error('Error updating admin:', error);
        res.status(500).json({ message: 'Error updating admin' });
    }
}

// Delete Admin
async function deleteAdminCont(req: Request, res: Response) {
    try {
        const admin_id = Number(req.params.admin_id);
        const result = await deleteAdmin(admin_id);
        
        if (result.success) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ message: result.message });
        }
    } catch (error) {
        console.error('Error deleting admin:', error);
        res.status(500).json({ message: 'Error deleting admin' });
    }
}

// Update Admin Status
async function updateAdminStatusCont(req: Request, res: Response) {
    try {
        const admin_id = Number(req.params.admin_id);
        const { status } = req.body;
        
        if (!status || (status !== 'active' && status !== 'inactive')) {
            return res.status(400).json({ message: 'Valid status (active/inactive) is required' });
        }
        
        const result = await updateAdminStatus(admin_id, status);
        res.status(200).json(result);
    } catch (error) {
        console.error('Error updating admin status:', error);
        res.status(500).json({ message: 'Error updating admin status' });
    }
}

// Renew Admin Password
async function renewAdminPasswordCont(req: Request, res: Response) {
    try {
        const admin_id = Number(req.params.admin_id);
        const { password_hashed, password_expires_at } = req.body;
        
        if (!password_hashed || !password_expires_at) {
            return res.status(400).json({ 
                message: 'Password and expiry date are required' 
            });
        }
        
        const result = await renewAdminPassword(admin_id, password_hashed, new Date(password_expires_at));
        res.status(200).json(result);
    } catch (error) {
        console.error('Error renewing password:', error);
        res.status(500).json({ message: 'Error renewing password' });
    }
}

// Check if Password is Expired
async function isPasswordExpiredCont(req: Request, res: Response) {
    try {
        const admin_id = Number(req.params.admin_id);
        const expired = await isPasswordExpired(admin_id);
        res.status(200).json({ expired });
    } catch (error) {
        console.error('Error checking password expiry:', error);
        res.status(500).json({ message: 'Error checking password expiry' });
    }
}

export {
    getAdminsByBranchCont,
    getAdminsBySlugAndBranchIdCont,
    getAdminByIdCont,
    getAdminByEmailCont,
    createAdminCont,
    updateAdminCont,
    deleteAdminCont,
    updateAdminStatusCont,
    renewAdminPasswordCont,
    isPasswordExpiredCont
};