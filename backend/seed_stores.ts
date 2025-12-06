import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const stores = [
        { name: "Tech Haven", address: "123 Silicon Way", email: "contact@techhaven.com" },
        { name: "Green Grocers", address: "45 Market St", email: "fresh@greengrocers.com" },
        { name: "Book Nook", address: "88 Library Ln", email: "read@booknook.com" },
        { name: "Coffee Corner", address: "101 Espresso Blvd", email: "brew@coffeecorner.com" },
        { name: "Gadget Galaxy", address: "22 Future Rd", email: "sales@gadgetgalaxy.com" },
    ];

    console.log("Seeding stores...");

    for (const store of stores) {
        const s = await prisma.store.create({
            data: {
                name: store.name,
                address: store.address,
                email: store.email,
                averageRating: (Math.random() * 2 + 3), // Random rating between 3 and 5
            },
        });
        console.log(`Created store: ${s.name}`);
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
