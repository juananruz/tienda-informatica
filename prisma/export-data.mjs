import { config } from "dotenv";
config({ path: ".env.local" });

import { PrismaClient } from "../src/generated/prisma/client"
const connectionString = process.env.DATABASE_URL

import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

import fs from 'fs';

const ruta = (archivo) => new URL(archivo, import.meta.url)

async function main() {
    const marcas = await prisma.marca.findMany();
    const categorias = await prisma.categoria.findMany();
    const productos = await prisma.producto.findMany({ include: { categorias: true } });

    fs.writeFileSync(
        ruta('marcas.json'),
        JSON.stringify(marcas, null, 2)
    );

    fs.writeFileSync(
        ruta('categorias.json'),
        JSON.stringify(categorias, null, 2)
    );

    fs.writeFileSync(
        ruta('productos.json'),
        JSON.stringify(productos, null, 2)
    );

    console.log(`Exportadas ${marcas.length} marcas, ${categorias.length} categorías y ${productos.length} productos.`);
}

main()
    .finally(() => prisma.$disconnect());
