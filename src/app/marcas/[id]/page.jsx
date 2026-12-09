import { connection } from 'next/server'
import Link from "next/link"
import { ArrowLeft, Tags } from "lucide-react"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { ViewTransition } from "@/components/view-transition"
import Image from '@/components/SafeImage';

import { getProductosIdNombre } from "@/lib/data/productos"
import { getMarca, getMarcasIdNombre } from "@/lib/data/marcas"
import { DeleteMarca, UpdateMarca } from "@/components/marcas"

import { BackLink } from "@/components/simpleui"
import { Spinner } from "@/components/simpleui"
import { defaultImage } from '@/lib/constants'

export async function generateStaticParams() {
    const marcas = await getMarcasIdNombre()
    if (!marcas?.length) return [{ id: '0' }]

    return marcas.map((marca) => ({
        id: String(marca.id),
    }))
}

export default function Page({ params }) {

    return (
        <div className='container mx-auto px-4 py-10'>

            <h1 className='px-4 pb-2 mb-8 border-b-4 border-purple-100 text-4xl text-purple-500 font-bold'>INFORMACIÓN DE MARCA</h1>

            <Suspense fallback={<Spinner />}>
                <Content params={params} />
            </Suspense>
        </div>
    )
}

const Content = async ({ params }) => {
    await connection()
    const { id } = await params

    const [marca, productosIdNombre] = await Promise.all([
        getMarca(id),
        getProductosIdNombre()
    ])

    if (!marca) notFound()

    const data = { ...marca, productosIdNombre }

    return (
        <>
            <BackLink className="mb-2 self-start size-10 grid place-content-center rounded-full border border-indigo-500 text-indigo-700 bg-indigo-200 hover:bg-indigo-500 hover:text-white hover:cursor-pointer" >
                <ArrowLeft />
            </BackLink>

            <ViewTransition name={`marca-imagen-${data.id}`}>
                <Image
                    src={data.imagenUrl || defaultImage}
                    alt={marca.nombre}
                    width={240}
                    height={240}
                    priority
                    className="size-60 object-cover rounded-xl shadow-md"
                />
            </ViewTransition>

            <div className='flex justify-between mt-10'>

                <div className="flex flex-col gap-4 text-xl">
                    <p className='text-3xl flex items-center gap-2'>
                        <Tags className="size-10 shrink-0" />{marca.nombre}
                    </p>
                    <p className='text-slate-400'>{marca.pais || "País no indicado"}</p>

                    {marca.productos?.length > 0
                        ? <p className='font-bold'>Productos de esta marca ({marca.productos.length}).</p>
                        : <p className='font-bold'>Esta marca no tiene productos asociados.</p>
                    }
                    <div className='flex gap-2 flex-wrap'>
                        {marca.productos.map(producto => (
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
                    <UpdateMarca data={data} />
                    <DeleteMarca data={data} />
                </div>
            </div >

        </>
    )
}
