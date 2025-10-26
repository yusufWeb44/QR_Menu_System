// backend/routes/menuItemsRoutes.ts
import { Router } from 'express';
import * as menuItemController from '../controllers/menuItemsController';

const router = Router();

router.get('/categories/:category_id/items', menuItemController.getAllItemsByCategory);

router.get('/items/:item_id', menuItemController.getItemById);

router.post('/items', menuItemController.createItem);

router.put('/items/:item_id', menuItemController.updateItem);

router.delete('/items/:item_id', menuItemController.deleteItem);

export default router;