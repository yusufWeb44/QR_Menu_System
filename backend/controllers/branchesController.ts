// branchesController.ts
import { Request, Response } from 'express';
import {
getAllBranchesByRestaurantId,
getBranchById,
getBranchByName,
createBranch,
deleteBranchById,
updateBranchPasswordById,
updateBranchPhoneById,
updateBranchNameById,
updateBranchAddressById
} from '../models/branchesModel';

// Function to get all branches by Restaurant ID

async function getAllBranchesByRestaurantIdCount(req: Request, res: Response) {
        try {
        const restaurant_id = parseInt(req.params.restaurant_id, 10); // router.get('/restaurant/:restaurant_id', getAllBranchesContByRestaurantId);
        const branches = await getAllBranchesByRestaurantId(restaurant_id);
        res.status(200).json(branches); // 200 = OK
        } catch (error) {
        console.error('Error fetching branches by Restaurant ID:', error);
        res.status(500).json({ message: 'Error fetching branches by Restaurant ID' }); // 500 = Internal Server Error
    }
}

// Function to get a branch by ID

async function getBranchContById(req: Request, res: Response) {
        try {
        const branch_id = Number(req.params.branch_id); // router.get('/:branch_id', getBranchContById);
        const branch = await getBranchById(branch_id);
        res.status(200).json(branch); // 200 = OK
        } catch (error) {
        console.error('Error fetching branch by ID:', error);
        res.status(500).json({ message: 'Error fetching branch by ID' }); // 500 = Internal Server Error
    }
}

// Function to get a branch by Name

async function getBranchContByName(req: Request, res: Response) {
        try {
        const branch_name = req.params.branch_name; // router.get('/name/:branch_name', getBranchContByName);
        const branch = await getBranchByName(branch_name);
        res.status(200).json(branch); // 200 = OK
        } catch (error) {
        console.error('Error fetching branch by Name:', error);
        res.status(500).json({ message: 'Error fetching branch by Name' }); // 500 = Internal Server Error
    }
}

// Function to create a new branch

async function createBranchCont(req: Request, res: Response) {
        try {
        const { restaurant_id, branch_name, branch_address, branch_phone, password } = req.body; // router.post('/', createBranchCont);
        const result = await createBranch({ restaurant_id, branch_name, branch_address, branch_phone, password });
        if (result) {
            res.status(201).json({ message: 'Branch created successfully' }); // 201 = Created
        } else {
            res.status(400).json({ message: 'Failed to create branch' }); // 400 = Bad Request
        }
        } catch (error) {
            console.error('Error creating branch:', error);
            res.status(500).json({ message: 'Error creating branch' }); // 500 = Internal Server Error
        }
}

// Function to delete a branch by ID

async function deleteBranchContById(req: Request, res: Response) {
        try {
        const branch_id = Number(req.params.branch_id); // router.delete('/:branch_id', deleteBranchContById);
        const result = await deleteBranchById(branch_id);
        if (result) {
            res.status(200).json({ message: 'Branch deleted successfully' }); // 200 = OK
        } else {
            res.status(404).json({ message: 'Branch not found' }); // 404 = Not Found
        }
    } catch (error) {
        console.error('Error deleting branch by ID:', error);
        res.status(500).json({ message: 'Error deleting branch by ID' }); // 500 = Internal Server Error
    }
}

// Function to update branch password by branch ID

async function updateBranchPasswordContById(req: Request, res: Response) {
        try {
        const branch_id = Number(req.params.branch_id); // router.put('/:branch_id/password', updateBranchPasswordContById);
        const { newPassword } = req.body;
        const result = await updateBranchPasswordById(branch_id, newPassword);
        if (result) {
            res.status(200).json({ message: 'Branch password updated successfully' }); // 200 = OK
        } else {
            res.status(404).json({ message: 'Branch not found' }); // 404 = Not Found
        }
        } catch (error) {
        console.error('Error updating branch password by ID:', error);
        res.status(500).json({ message: 'Error updating branch password by ID' }); // 500 = Internal Server Error
    }
}

// Function to update branch phone by branch ID

async function updateBranchPhoneContById(req: Request, res: Response) {
        try {
        const branch_id = Number(req.params.branch_id); // router.put('/:branch_id/phone', updateBranchPhoneContById);
        const { newPhone } = req.body;
        const result = await updateBranchPhoneById(branch_id, newPhone);
        if (result) {
            res.status(200).json({ message: 'Branch phone updated successfully' }); // 200 = OK
        } else {
            res.status(404).json({ message: 'Branch not found' }); // 404 = Not Found
        }
        } catch (error) {
        console.error('Error updating branch phone by ID:', error);
        res.status(500).json({ message: 'Error updating branch phone by ID' }); // 500 = Internal Server Error
    }
}

// Function to update branch name by branch ID

async function updateBranchNameContById(req: Request, res: Response) {
        try {
        const branch_id = Number(req.params.branch_id); // router.put('/:branch_id/name', updateBranchNameContById);
        const { newName } = req.body;
        const result = await updateBranchNameById(branch_id, newName);
        if (result) {
            res.status(200).json({ message: 'Branch name updated successfully' }); // 200 = OK
        } else {
            res.status(404).json({ message: 'Branch not found' }); // 404 = Not Found
        }
    } catch (error) {
        console.error('Error updating branch name by ID:', error);
        res.status(500).json({ message: 'Error updating branch name by ID' }); // 500 = Internal Server Error
    }
}

// Function to update branch address by branch ID

async function updateBranchAddressContById(req: Request, res: Response) {
        try {
        const branch_id = Number(req.params.branch_id); // router.put('/:branch_id/address', updateBranchAddressContById);
        const { newAddress } = req.body;
        const result = await updateBranchAddressById(branch_id, newAddress);
        if (result) {
            res.status(200).json({ message: 'Branch address updated successfully' }); // 200 = OK
        } else {
            res.status(404).json({ message: 'Branch not found' }); // 404 = Not Found
        }
        }catch (error){
                console.error('Error updating branch address by ID:', error);
                res.status(500).json({ message: 'Error updating branch address by ID' }); // 500 = Internal Server Error
        }
}

export {
    updateBranchPasswordContById,
    updateBranchPhoneContById,
    updateBranchNameContById,
    updateBranchAddressContById,
    getAllBranchesByRestaurantIdCount,
    getBranchContById,
    getBranchContByName,
    createBranchCont,
    deleteBranchContById
};