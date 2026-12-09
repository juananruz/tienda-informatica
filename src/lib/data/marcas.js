'use server'
import prisma from '@/lib/prisma'
import { cacheTag } from 'next/cache'

export async function getMarcas() {
    'use cache'
    cacheTag('marcas')

    try {
        const marcas = await prisma.marca.findMany({
            orderBy: { nombre: 'asc' },
            include: {
                productos: true,
                _count: {
                    select: { productos: true }
                }
            }
        })

        return marcas;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getMarca(id) {
    'use cache'
    cacheTag('marcas', `marca:${id}`)

    try {
        const marca = await prisma.marca.findUnique({
            where: { id: +id },
            include: {
                productos: {
                    orderBy: { nombre: 'asc' }
                }
            }
        })

        return marca;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getMarcasIdNombre() {
    'use cache'
    cacheTag('marcas', 'marcas:id-nombre')

    try {
        const marcas = await prisma.marca.findMany({
            select: {
                id: true,
                nombre: true
            },
            orderBy: { nombre: 'asc' }
        })

        return marcas;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getMarcasSinProductos() {
    'use cache'
    cacheTag('marcas', 'marcas:sin-productos')

    try {
        const marcas = await prisma.marca.findMany({
            where: {
                productos: {
                    none: {},
                },
            }
        })

        return marcas;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
