// backend/controllers/branchesController.ts (محدث بالكامل)
// ============================================
import { Request, Response } from 'express';
import {
    getAllBranchesByRestaurantId,
    getAllBranchesByRestaurantSlug,
    getBranchById,
    getBranchByName,
    getBranchBySlugAndId,
    verifyBranchBelongsToRestaurant,
    createBranch,
    deleteBranchById,
    updateBranchNameById,
    updateBranchAddressById,
    updateBranchPhoneById,
    updateBranchWorkDaysById
} from '../models/branchesModel';

// Get all branches by Restaurant ID
async function getAllBranchesByRestaurantIdCount(req: Request, res: Response) {
    try {
        const restaurant_id = parseInt(req.params.restaurant_id, 10);
        const branches = await getAllBranchesByRestaurantId(restaurant_id);
        res.status(200).json(branches);
    } catch (error) {
        console.error('Error fetching branches by Restaurant ID:', error);
        res.status(500).json({ message: 'Error fetching branches by Restaurant ID' });
    }
}

// Get all branches by Restaurant Slug (جديد)
async function getAllBranchesByRestaurantSlugCont(req: Request, res: Response) {
    try {
        const restaurant_slug = req.params.restaurant_slug;
        const branches = await getAllBranchesByRestaurantSlug(restaurant_slug);
        res.status(200).json(branches);
    } catch (error) {
        console.error('Error fetching branches by slug:', error);
        res.status(500).json({ message: 'Error fetching branches by slug' });
    }
}

// Get a branch by ID
async function getBranchContById(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const branch = await getBranchById(branch_id);
        if (branch) {
            res.status(200).json(branch);
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error fetching branch by ID:', error);
        res.status(500).json({ message: 'Error fetching branch by ID' });
    }
}

// Get Branch with Restaurant Info by Slug + Branch ID (جديد - الأهم!)
async function getBranchBySlugAndIdCont(req: Request, res: Response) {
    try {
        const { restaurant_slug, branch_id } = req.params;
        const branch = await getBranchBySlugAndId(restaurant_slug, Number(branch_id));
        
        if (branch) {
            res.status(200).json(branch);
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error fetching branch:', error);
        res.status(500).json({ message: 'Error fetching branch' });
    }
}

// Verify Branch belongs to Restaurant (جديد - middleware helper)
async function verifyBranchCont(req: Request, res: Response) {
    try {
        const { restaurant_slug, branch_id } = req.params;
        const isValid = await verifyBranchBelongsToRestaurant(restaurant_slug, Number(branch_id));
        
        res.status(200).json({ valid: isValid });
    } catch (error) {
        console.error('Error verifying branch:', error);
        res.status(500).json({ message: 'Error verifying branch' });
    }
}

// Get a branch by Name
async function getBranchContByName(req: Request, res: Response) {
    try {
        const branch_name = req.params.branch_name;
        const branch = await getBranchByName(branch_name);
        if (branch) {
            res.status(200).json(branch);
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error fetching branch by Name:', error);
        res.status(500).json({ message: 'Error fetching branch by Name' });
    }
}

// Create a new branch
async function createBranchCont(req: Request, res: Response) {
    try {
        const { restaurant_id, branch_name, branch_address, branch_phone, branch_work_days } = req.body;
        
        if (!restaurant_id || !branch_name) {
            return res.status(400).json({ message: 'Restaurant ID and branch name are required' });
        }
        
        const result = await createBranch({ 
            restaurant_id, 
            branch_name, 
            branch_address, 
            branch_phone,
            branch_work_days
        });
        
        if (result.success) {
            res.status(201).json({ 
                message: 'Branch created successfully',
                branch_id: result.branch_id
            });
        } else {
            res.status(400).json({ message: 'Failed to create branch' });
        }
    } catch (error) {
        console.error('Error creating branch:', error);
        res.status(500).json({ message: 'Error creating branch' });
    }
}

// Delete a branch by ID
async function deleteBranchContById(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const result = await deleteBranchById(branch_id);
        if (result.success) {
            res.status(200).json({ message: 'Branch deleted successfully' });
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error deleting branch by ID:', error);
        res.status(500).json({ message: 'Error deleting branch by ID' });
    }
}

// Update branch phone by branch ID
async function updateBranchPhoneContById(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const { newPhone } = req.body;
        const result = await updateBranchPhoneById(branch_id, newPhone);
        if (result.success) {
            res.status(200).json({ message: 'Branch phone updated successfully' });
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error updating branch phone by ID:', error);
        res.status(500).json({ message: 'Error updating branch phone by ID' });
    }
}

// Update branch name by branch ID
async function updateBranchNameContById(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const { newName } = req.body;
        const result = await updateBranchNameById(branch_id, newName);
        if (result.success) {
            res.status(200).json({ message: 'Branch name updated successfully' });
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error updating branch name by ID:', error);
        res.status(500).json({ message: 'Error updating branch name by ID' });
    }
}

// Update branch address by branch ID
async function updateBranchAddressContById(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const { newAddress } = req.body;
        const result = await updateBranchAddressById(branch_id, newAddress);
        if (result.success) {
            res.status(200).json({ message: 'Branch address updated successfully' });
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error updating branch address by ID:', error);
        res.status(500).json({ message: 'Error updating branch address by ID' });
    }
}

// Update branch work days by branch ID (جديد)
async function updateBranchWorkDaysContById(req: Request, res: Response) {
    try {
        const branch_id = Number(req.params.branch_id);
        const { workDays } = req.body;
        const result = await updateBranchWorkDaysById(branch_id, workDays);
        if (result.success) {
            res.status(200).json({ message: 'Branch work days updated successfully' });
        } else {
            res.status(404).json({ message: 'Branch not found' });
        }
    } catch (error) {
        console.error('Error updating branch work days:', error);
        res.status(500).json({ message: 'Error updating branch work days' });
    }
}

export {
    getAllBranchesByRestaurantIdCount,
    getAllBranchesByRestaurantSlugCont,
    getBranchContById,
    getBranchBySlugAndIdCont,
    verifyBranchCont,
    getBranchContByName,
    createBranchCont,
    deleteBranchContById,
    updateBranchPhoneContById,
    updateBranchNameContById,
    updateBranchAddressContById,
    updateBranchWorkDaysContById
};