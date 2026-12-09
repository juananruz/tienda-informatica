import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

const LECTURAS = ['findMany', 'findUnique', 'findFirst', 'findUniqueOrThrow', 'findFirstOrThrow', 'count', 'aggregate', 'groupBy'];

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function crearPrisma() {
    const base = new PrismaClient({
        adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });

    return base.$extends({
        query: {
            $allModels: {
                async $allOperations({ operation, args, query }) {
                    const intentos = LECTURAS.includes(operation) ? 3 : 1;

                    for (let i = 1; ; i++) {
                        try {
                            return await query(args);
                        } catch (error) {
                            if (i >= intentos) throw error;
                            await esperar(1000 * i);
                        }
                    }
                },
            },
        },
    });
}

const globalForPrisma = globalThis

const prisma = globalForPrisma.prisma ?? crearPrisma();

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}

export default prisma
