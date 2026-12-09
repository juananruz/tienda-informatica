'use server'
import prisma from '@/lib/prisma'
import { cacheTag } from 'next/cache'

export async function getCategorias() {
    'use cache'
    cacheTag('categorias')

    try {
        const categorias = await prisma.categoria.findMany({
            orderBy: { nombre: 'asc' },
            include: {
                productos: {
                    include: {
                        producto: true
                    }
                },
                _count: {
                    select: { productos: true }
                }
            }
        })

        return categorias;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getCategoria(id) {
    'use cache'
    cacheTag('categorias', `categoria:${id}`)

    try {
        const categoria = await prisma.categoria.findUnique({
            where: { id: +id },
            include: {
                productos: {
                    include: {
                        producto: true
                    }
                }
            }
        })

        return categoria;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getCategoriasIdNombre() {
    'use cache'
    cacheTag('categorias', 'categorias:id-nombre')

    try {
        const categorias = await prisma.categoria.findMany({
            select: {
                id: true,
                nombre: true
            },
            orderBy: { nombre: 'asc' }
        })

        return categorias;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getCategoriasSinProductos() {
    'use cache'
    cacheTag('categorias', 'categorias:sin-productos')

    try {
        const categorias = await prisma.categoria.findMany({
            where: {
                productos: {
                    none: {},
                },
            }
        })

        return categorias;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
