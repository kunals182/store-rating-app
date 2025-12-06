import { Router } from 'express';
import * as storeController from '../controllers/storeController';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware';

const router = Router();

// Create Store - ADMIN only
router.post('/', authenticateToken, authorizeRole(['ADMIN']), storeController.createStore);

// Update Store - ADMIN only
router.put('/:id', authenticateToken, authorizeRole(['ADMIN']), storeController.updateStore);

// Get All Stores - Authenticated Users (Admin, Normal User)
// Admin sees list, Normal user sees list.
router.get('/', authenticateToken, storeController.getStores);

// Store Owner Dashboard Stats
router.get('/my-stats', authenticateToken, authorizeRole(['STORE_OWNER']), storeController.getMyStoreStats);

export default router;
