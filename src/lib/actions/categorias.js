'use server'
import prisma from '@/lib/prisma'
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

import { imageUpload } from '@/lib/cloudinary'

function getProductosIds(formData) {
  const ids = formData.getAll('productos')
    .map(id => +id)
    .filter(id => Number.isInteger(id) && id > 0)

  return [...new Set(ids)].map(productoId => ({ productoId }))
}

export async function createCategoria(prevState, formData) {
  const nombre = formData.get('nombre')?.trim()
  const descripcion = formData.get('descripcion')?.trim() || null
  let imagenUrl = formData.get('imagenUrl')

  const productos = getProductosIds(formData)

  if (!nombre) {
    return {
      type: "error",
      message: "El nombre de la categoría es obligatorio"
    }
  }

  try {
    if (imagenUrl?.size > 0) {
      imagenUrl = await imageUpload(imagenUrl, 'tienda-informatica/categorias')

      if (!imagenUrl) {
        return {
          type: "error",
          message: "Error al subir la imagen a Cloudinary"
        }
      }
    } else {
      imagenUrl = null
    }

    await prisma.categoria.create({
      data: {
        nombre,
        descripcion,
        ...(imagenUrl && { imagenUrl }),
        productos: { create: productos },
      }
    })

    updateTag('categorias')
    updateTag('productos')

    return {
      type: "success",
      message: "Categoría creada correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al crear la categoría"
    }
  }
}

export async function updateCategoria(prevState, formData) {
  const id = Number(formData.get('id'))
  const nombre = formData.get('nombre')?.trim()
  const descripcion = formData.get('descripcion')?.trim() || null
  let imagenUrl = formData.get('imagenUrl')

  const productos = getProductosIds(formData)

  if (!nombre) {
    return {
      type: "error",
      message: "El nombre de la categoría es obligatorio"
    }
  }

  try {
    if (imagenUrl?.size > 0) {
      imagenUrl = await imageUpload(imagenUrl, 'tienda-informatica/categorias')

      if (!imagenUrl) {
        return {
          type: "error",
          message: "Error al subir la imagen a Cloudinary"
        }
      }
    } else {
      imagenUrl = null
    }

    await prisma.categoria.update({
      where: { id },
      data: {
        nombre,
        descripcion,
        ...(imagenUrl && { imagenUrl }),
        productos: {
          deleteMany: {},
          create: productos
        },
      }
    })

    updateTag('categorias')
    updateTag('productos')

    return {
      type: "success",
      message: "Categoría actualizada correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al actualizar la categoría"
    }
  }
}

export async function deleteCategoria(prevState, formData) {
  const id = Number(formData.get('id'))

  try {
    await prisma.categoria.delete({
      where: { id },
    })

    updateTag('categorias')
    updateTag('productos')

  } catch (error) {
    return {
      type: "error",
      message: "Error al eliminar la categoría"
    }
  }

  redirect('/categorias')
}