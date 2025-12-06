import { Request, Response } from 'express';
import * as userService from '../services/userService';

export const getUsers = async (req: Request, res: Response) => {
    try {
        // Extract query params for filtering
        const filters = req.query;
        const users = await userService.getAllUsers(filters);
        res.json(users);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await userService.updateUser(id, req.body);
        res.json(user);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const updatePassword = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        const { password } = req.body;

        if (!userId) throw new Error("User not found");
        if (!password) throw new Error("Password is required");

        await userService.updateUserPassword(userId, password);
        res.status(200).json({ message: "Password updated successfully" });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
}
