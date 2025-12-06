import { Router } from 'express';
import * as ratingController from '../controllers/ratingController';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware';

const router = Router();

// Submit Rating - Normal User only (technically Admin not barred but requirement says Normal User)
// Let's allow USER role.
router.post('/', authenticateToken, authorizeRole(['USER']), ratingController.submitRating);

// Admin Dashboard Stats
router.get('/dashboard', authenticateToken, authorizeRole(['ADMIN']), ratingController.getDashboardStats);

export default router;
