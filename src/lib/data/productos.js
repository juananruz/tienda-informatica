'use server'
import prisma from '@/lib/prisma'
import { cacheTag } from 'next/cache'

export async function getProductos() {
    'use cache'
    cacheTag('productos')

    try {
        const productos = await prisma.producto.findMany({
            orderBy: { id: 'desc' },
            include: {
                marca: true,
                categorias: {
                    include: {
                        categoria: true
                    }
                }
            }
        })

        return productos
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getProducto(id) {
    'use cache'
    cacheTag('productos', `producto:${id}`)

    try {
        const producto = await prisma.producto.findUnique({
            where: { id: +id },
            include: {
                marca: true,
                categorias: {
                    include: {
                        categoria: true
                    }
                }
            }
        })

        return producto;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getProductosIdNombre() {
    'use cache'
    cacheTag('productos', 'productos:id-nombre')

    try {
        const productos = await prisma.producto.findMany({
            select: {
                id: true,
                nombre: true
            },
            orderBy: { nombre: 'asc' }
        })

        return productos;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getProductosSinMarca() {
    'use cache'
    cacheTag('productos', 'productos:sin-marca')

    try {
        const productos = await prisma.producto.findMany({
            where: {
                marcaId: null
            }
        })

        return productos;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getProductosSinCategoria() {
    'use cache'
    cacheTag('productos', 'productos:sin-categoria')

    try {
        const productos = await prisma.producto.findMany({
            where: {
                categorias: {
                    none: {},
                },
            }
        })

        return productos;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
