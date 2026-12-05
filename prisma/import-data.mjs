import { config } from "dotenv";
config({ path: ".env.local" });

import { PrismaClient } from "../src/generated/prisma/client"
const connectionString = process.env.DATABASE_URL

import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

import marcas from './marcas.json' with { type: 'json'}
import categorias from './categorias.json' with { type: 'json'}
import productos from './productos.json' with { type: 'json'}

async function main() {

    await prisma.producto.deleteMany({})
    await prisma.marca.deleteMany({})
    await prisma.categoria.deleteMany({})

    await prisma.marca.createMany({
        data: marcas,
        skipDuplicates: true,
    });

    await prisma.categoria.createMany({
        data: categorias,
        skipDuplicates: true,
    });

    const productosCreados = await prisma.$transaction(productos.map(producto => {
        const { categorias, ...datosProducto } = producto;

        return prisma.producto.create({
            data: {
                ...datosProducto,
                categorias: categorias?.length ? {
                    create: categorias.map(({ categoriaId }) => ({ categoriaId }))
                } : undefined
            },
        })
    }));

    console.log('productos creados', productosCreados.length)

    for (const tabla of ['Marca', 'Categoria', 'Producto']) {
        await prisma.$executeRawUnsafe(
            `SELECT setval(pg_get_serial_sequence('"${tabla}"', 'id'), COALESCE((SELECT MAX(id) FROM "${tabla}"), 0) + 1, false)`
        );
    }

    console.log(`Se insertaron ${marcas.length} marcas.`);
    console.log(`Se insertaron ${categorias.length} categorías.`);
    console.log(`Se insertaron ${productos.length} productos.`);
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });
