'use server'
import prisma from '@/lib/prisma'
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

import { imageUpload } from '@/lib/cloudinary'

export async function createMarca(prevState, formData) {
  const nombre = formData.get('nombre')?.trim()
  const pais = formData.get('pais')?.trim() || null
  let imagenUrl = formData.get('imagenUrl')

  const productos = formData.getAll('productos').map(id => ({ id: +id }))

  if (!nombre) {
    return {
      type: "error",
      message: "El nombre de la marca es obligatorio"
    }
  }

  try {
    if (imagenUrl?.size > 0) {
      imagenUrl = await imageUpload(imagenUrl, 'tienda-informatica/marcas')

      if (!imagenUrl) {
        return {
          type: "error",
          message: "Error al subir la imagen a Cloudinary"
        }
      }
    } else {
      imagenUrl = null
    }

    await prisma.marca.create({
      data: {
        nombre,
        pais,
        ...(imagenUrl && { imagenUrl }),
        productos: { connect: productos },
      }
    })

    updateTag('marcas')
    updateTag('productos')

    return {
      type: "success",
      message: "Marca creada correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al crear la marca"
    }
  }
}

export async function updateMarca(prevState, formData) {
  const id = Number(formData.get('id'))
  const nombre = formData.get('nombre')?.trim()
  const pais = formData.get('pais')?.trim() || null
  let imagenUrl = formData.get('imagenUrl')

  const productos = formData.getAll('productos').map(id => ({ id: +id }))

  if (!nombre) {
    return {
      type: "error",
      message: "El nombre de la marca es obligatorio"
    }
  }

  try {
    if (imagenUrl?.size > 0) {
      imagenUrl = await imageUpload(imagenUrl, 'tienda-informatica/marcas')

      if (!imagenUrl) {
        return {
          type: "error",
          message: "Error al subir la imagen a Cloudinary"
        }
      }
    } else {
      imagenUrl = null
    }

    await prisma.marca.update({
      where: { id },
      data: {
        nombre,
        pais,
        ...(imagenUrl && { imagenUrl }),
        productos: { set: productos },
      }
    })

    updateTag('marcas')
    updateTag('productos')

    return {
      type: "success",
      message: "Marca modificada correctamente"
    }

  } catch (error) {
    return {
      type: "error",
      message: "Error al modificar la marca"
    }
  }
}

export async function deleteMarca(prevState, formData) {
  const id = Number(formData.get('id'))

  try {
    await prisma.marca.delete({
      where: { id }
    })

    updateTag('marcas')
    updateTag('productos')

  } catch (error) {
    console.log(error)
    return {
      type: "error",
      message: "Error al eliminar la marca"
    }
  }

  redirect('/marcas')
}