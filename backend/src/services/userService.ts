import prisma from '../utils/prismaClient';
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

export const getAllUsers = async (filters: any) => {
    const { role, email, name, address, sortBy, sortOrder } = filters;

    const where: any = {};
    if (role) where.role = role;
    if (email) where.email = { contains: email, mode: 'insensitive' };
    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (address) where.address = { contains: address, mode: 'insensitive' };

    const orderBy: any = {};
    if (sortBy) {
        orderBy[sortBy] = sortOrder || 'asc';
    } else {
        orderBy.createdAt = 'desc';
    }

    const users = await prisma.user.findMany({
        where,
        orderBy,
        select: {
            id: true,
            name: true,
            email: true,
            address: true,
            role: true,
            createdAt: true,
            store: {
                select: {
                    averageRating: true
                }
            }
        }
    });

    return users.map(u => ({
        ...u,
        storeRating: u.store?.averageRating || null
    }));
};

export const createUser = async (data: any) => {
    const { password, ...rest } = data;
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    return prisma.user.create({
        data: {
            ...rest,
            password: hashedPassword,
        }
    });
};

export const updateUser = async (id: string, data: any) => {
    if (data.password) {
        data.password = await bcrypt.hash(data.password, SALT_ROUNDS);
    }
    return prisma.user.update({
        where: { id },
        data
    });
};

export const updateUserPassword = async (userId: string, newPassword: string) => {
    const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await prisma.user.update({
        where: { id: userId },
        data: { password: hashedPassword }
    });
};
