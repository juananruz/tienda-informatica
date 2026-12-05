'use server'
import prisma from '@/lib/prisma'
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

import { imageUpload } from '@/lib/cloudinary'

function getCategoriasIds(formData) {
  const ids = formData.getAll('categorias')
    .map(id => +id)
    .filter(id => Number.isInteger(id) && id > 0)

  return [...new Set(ids)].map(categoriaId => ({ categoriaId }))
}

export async function createProducto(prevState, formData) {
  const nombre = formData.get('nombre')?.trim()
  const precio = Number(formData.get('precio'))
  const stock = Number(formData.get('stock'))
  const marcaId = Number(formData.get('marcaId')) || null
  let imagenUrl = formData.get('imagenUrl')

  const categorias = getCategoriasIds(formData)

  if (!nombre) {
    return {
      type: "error",
      message: "El nombre del producto es obligatorio"
    }
  }

  try {
    if (imagenUrl?.size > 0) {
      imagenUrl = await imageUpload(imagenUrl, 'tienda-informatica/productos')

      if (!imagenUrl) {
        return {
          type: "error",
          message: "Error al subir la imagen a Cloudinary"
        }
      }
    } else {
      imagenUrl = null
    }

    await prisma.producto.create({
      data: {
        nombre,
        precio: Number.isFinite(precio) && precio >= 0 ? precio : 0,
        stock: Number.isInteger(stock) && stock >= 0 ? stock : 0,
        ...(imagenUrl && { imagenUrl }),
        marcaId,
        categorias: { create: categorias },
      },
    })

    updateTag('productos')
    updateTag('marcas')
    updateTag('categorias')

    return {
      type: "success",
      message: "Producto creado correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al crear el producto"
    }
  }
}

export async function updateProducto(prevState, formData) {
  const id = Number(formData.get('id'))
  const nombre = formData.get('nombre')?.trim()
  const precio = Number(formData.get('precio'))
  const stock = Number(formData.get('stock'))
  const marcaId = Number(formData.get('marcaId')) || null
  let imagenUrl = formData.get('imagenUrl')

  const categorias = getCategoriasIds(formData)

  if (!nombre) {
    return {
      type: "error",
      message: "El nombre del producto es obligatorio"
    }
  }

  try {
    if (imagenUrl?.size > 0) {
      imagenUrl = await imageUpload(imagenUrl, 'tienda-informatica/productos')

      if (!imagenUrl) {
        return {
          type: "error",
          message: "Error al subir la imagen a Cloudinary"
        }
      }
    } else {
      imagenUrl = null
    }

    await prisma.producto.update({
      where: { id },
      data: {
        nombre,
        precio: Number.isFinite(precio) && precio >= 0 ? precio : 0,
        stock: Number.isInteger(stock) && stock >= 0 ? stock : 0,
        ...(imagenUrl && { imagenUrl }),
        marcaId,
        categorias: {
          deleteMany: {},
          create: categorias
        },
      },
    })

    updateTag('productos')
    updateTag('marcas')
    updateTag('categorias')

    return {
      type: "success",
      message: "Producto actualizado correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al actualizar el producto"
    }
  }
}

export async function deleteProducto(prevState, formData) {
  const id = Number(formData.get('id'))

  try {
    await prisma.producto.delete({
      where: { id },
    })

    updateTag('productos')
    updateTag('marcas')
    updateTag('categorias')

  } catch (error) {
    return {
      type: "error",
      message: "Error al eliminar el producto"
    }
  }

  redirect('/productos')
}