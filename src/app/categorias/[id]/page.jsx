import { connection } from 'next/server'
import Link from "next/link"
import { ArrowLeft, Layers } from "lucide-react"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { ViewTransition } from "@/components/view-transition"
import Image from '@/components/SafeImage';

import { getProductosIdNombre } from "@/lib/data/productos"
import { getCategoria, getCategoriasIdNombre } from "@/lib/data/categorias"
import { DeleteCategoria, UpdateCategoria } from "@/components/categorias"

import { BackLink } from "@/components/simpleui"
import { Spinner } from "@/components/simpleui"
import { defaultImage } from '@/lib/constants'

export async function generateStaticParams() {
    const categorias = await getCategoriasIdNombre()
    if (!categorias?.length) return [{ id: '0' }]

    return categorias.map((categoria) => ({
        id: String(categoria.id),
    }))
}

export default function Page({ params }) {

    return (
        <div className='container mx-auto px-4 py-10'>

            <h1 className='px-4 pb-2 mb-8 border-b-4 border-emerald-100 text-4xl text-emerald-500 font-bold'>INFORMACIÓN DE CATEGORÍA</h1>

            <Suspense fallback={<Spinner />}>
                <Content params={params} />
            </Suspense>
        </div>
    )
}

const Content = async ({ params }) => {
    await connection()
    const { id } = await params

    const [categoria, productosIdNombre] = await Promise.all([
        getCategoria(id),
        getProductosIdNombre()
    ])

    if (!categoria) notFound()

    const data = { ...categoria, productosIdNombre }

    const productosAsociados = (categoria.productos || [])
        .map((item) => item.producto)
        .filter(Boolean)

    return (
        <>
            <BackLink className="mb-2 self-start size-10 grid place-content-center rounded-full border border-indigo-500 text-indigo-700 bg-indigo-200 hover:bg-indigo-500 hover:text-white hover:cursor-pointer" >
                <ArrowLeft />
            </BackLink>

            <ViewTransition name={`categoria-imagen-${data.id}`}>
                <Image
                    src={data.imagenUrl || defaultImage}
                    alt={categoria.nombre}
                    width={240}
                    height={240}
                    priority
                    className="size-60 object-cover rounded-xl shadow-md"
                />
            </ViewTransition>

            <div className='flex justify-between mt-10'>

                <div className="flex flex-col gap-4 text-xl">
                    <p className='text-3xl flex items-center gap-2'>
                        <Layers className="size-10 shrink-0" />{categoria.nombre}
                    </p>
                    <p className='text-slate-400'>{categoria.descripcion || "Sin descripción"}</p>

                    {productosAsociados.length > 0
                        ? <p className='font-bold'>Productos en esta categoría ({productosAsociados.length}).</p>
                        : <p className='font-bold'>No hay productos asignados a esta categoría.</p>
                    }
                    <div className='flex gap-2 flex-wrap'>
                        {productosAsociados.map(producto => (
                            <Link prefetch href={'/productos/' + producto.id} key={producto.id} className='flex flex-col items-center'>
                                <ViewTransition name={`producto-imagen-${producto.id}`}>
                                    <Image src={producto.imagenUrl || defaultImage} alt={producto.nombre} width={80} height={80} className='size-20 rounded-full object-cover' />
                                </ViewTransition>
                                <p>{producto.nombre}</p>
                                <p className='text-sm text-slate-400'>{producto.precio} € · {producto.stock} uds.</p>
                            </Link>
                        ))}
                    </div>

                </div>

                <div className='flex gap-2'>
                    <UpdateCategoria data={data} />
                    <DeleteCategoria data={data} />
                </div>
            </div >

        </>
    )
}
