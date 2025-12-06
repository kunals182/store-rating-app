import { Request, Response } from 'express';
import * as ratingService from '../services/ratingService';

export const submitRating = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) throw new Error("User unauthorized");

        const result = await ratingService.submitRating(userId, req.body);
        res.status(200).json(result);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        const stats = await ratingService.getDashboardStats();
        res.json(stats);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
