import prisma from '../utils/prismaClient';

export const submitRating = async (userId: string, data: any) => {
    const { storeId, score } = data;

    if (score < 1 || score > 5) throw new Error("Score must be between 1 and 5");

    // Check if rating exists
    const existingRating = await prisma.rating.findUnique({
        where: {
            userId_storeId: {
                userId,
                storeId
            }
        }
    });

    if (existingRating) {
        // Update
        await prisma.rating.update({
            where: { id: existingRating.id },
            data: { score }
        });
    } else {
        // Create
        await prisma.rating.create({
            data: {
                score,
                userId,
                storeId
            }
        });
    }

    // Recalculate Average
    await updateStoreAverage(storeId);

    return { message: "Rating submitted successfully" };
};

const updateStoreAverage = async (storeId: string) => {
    const aggregations = await prisma.rating.aggregate({
        where: { storeId },
        _avg: { score: true }
    });

    const averageRating = aggregations._avg.score || 0;

    await prisma.store.update({
        where: { id: storeId },
        data: { averageRating }
    });
};

export const getDashboardStats = async () => {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();

    return {
        totalUsers,
        totalStores,
        totalRatings
    };
};
