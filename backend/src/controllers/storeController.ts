import { Request, Response } from 'express';
import * as storeService from '../services/storeService';

export const createStore = async (req: Request, res: Response) => {
    try {
        const store = await storeService.createStore(req.body);
        res.status(201).json(store);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const updateStore = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const store = await storeService.updateStore(id, req.body);
        res.json(store);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const getStores = async (req: Request, res: Response) => {
    try {
        const stores = await storeService.getAllStores(req.query);
        res.json(stores);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getMyStoreStats = async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;
        if (!userId) throw new Error("User unauthorized");

        const stats = await storeService.getStoreStatsForOwner(userId);
        res.json(stats);
    } catch (error: any) {
        res.status(404).json({ message: error.message });
    }
};
