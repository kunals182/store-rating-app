import prisma from '../utils/prismaClient';

export const createStore = async (data: any) => {
    const { name, email, address, ownerId } = data;
    return await prisma.store.create({
        data: {
            name,
            email,
            address,
            ownerId: ownerId || undefined
        }
    });
};

export const updateStore = async (id: string, data: any) => {
    return prisma.store.update({
        where: { id },
        data
    });
};

export const getAllStores = async (filters: any) => {
    const { name, address, sortBy, sortOrder } = filters;
    const where: any = {};

    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (address) where.address = { contains: address, mode: 'insensitive' };

    const orderBy: any = {};
    if (sortBy) {
        orderBy[sortBy] = sortOrder || 'asc';
    } else {
        orderBy.createdAt = 'desc';
    }

    return await prisma.store.findMany({
        where,
        orderBy,
        include: {
            owner: { select: { name: true, email: true } }
        }
    });
};

export const getStoreById = async (id: string, userId?: string) => {
    const store = await prisma.store.findUnique({
        where: { id },
        include: {
            ratings: {
                where: userId ? { userId } : { score: -1 },
                select: { score: true }
            }
        }
    });

    if (!store) throw new Error("Store not found");

    const userRating = userId && store.ratings.length > 0 ? store.ratings[0].score : null;
    const { ratings, ...rest } = store;
    return { ...rest, userRating };
};

export const getStoreStatsForOwner = async (ownerId: string) => {
    const store = await prisma.store.findUnique({
        where: { ownerId },
        include: {
            ratings: {
                include: {
                    user: { select: { name: true, email: true, address: true } }
                }
            }
        }
    });

    if (!store) throw new Error("Store not found for this owner");

    return {
        storeName: store.name,
        averageRating: store.averageRating,
        ratings: store.ratings.map(r => ({
            id: r.id,
            score: r.score,
            user: r.user,
            createdAt: r.createdAt
        }))
    };
};
