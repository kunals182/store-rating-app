import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.findFirst({
        where: {
            name: 'kunal dipak salunkhe'
        }
    });

    if (user) {
        const updated = await prisma.user.update({
            where: { id: user.id },
            data: { role: 'ADMIN' },
        });
        console.log(`Success! User ${updated.name} (${updated.email}) is now an ADMIN.`);
    } else {
        console.log("User not found via exact match. Updating ALL users to ADMIN (Dev Mode).");
        const updated = await prisma.user.updateMany({
            data: { role: 'ADMIN' },
        });
        console.log(`Updated ${updated.count} users to ADMIN.`);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
