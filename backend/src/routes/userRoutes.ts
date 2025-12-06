import { Router } from 'express';
import * as userController from '../controllers/userController';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware';

const router = Router();

// Get all users - ADMIN only
router.get('/', authenticateToken, authorizeRole(['ADMIN']), userController.getUsers);

// Create user - ADMIN only
router.post('/', authenticateToken, authorizeRole(['ADMIN']), userController.createUser);

// Update user (details) - ADMIN only
router.put('/:id', authenticateToken, authorizeRole(['ADMIN']), userController.updateUser);

// Update own password - All authenticated users
router.put('/password', authenticateToken, userController.updatePassword);

export default router;
