import { connection } from 'next/server'
import { Spinner } from '@/components/simpleui'
import { DeleteProducto, UpdateProducto } from '@/components/productos'
import { getProducto, getProductosIdNombre } from '@/lib/data/productos'
import { getMarcasIdNombre } from '@/lib/data/marcas'
import { getCategoriasIdNombre } from '@/lib/data/categorias'
import { Suspense } from "react"
import { ViewTransition } from "@/components/view-transition"
import { ArrowLeft, Package } from 'lucide-react'
import Link from 'next/link'
import Image from '@/components/SafeImage';
import { BackLink } from '@/components/simpleui'
import { notFound } from 'next/navigation'
import { defaultImage } from '@/lib/constants'

export async function generateStaticParams() {
    const productos = await getProductosIdNombre()
    if (!productos?.length) return [{ id: '0' }]

    return productos.map((producto) => ({
        id: String(producto.id),
    }))
}

export default function Page({ params }) {

    return (
        <div className='container mx-auto px-4 py-10'>

            <h1 className='px-4 pb-2 mb-8 border-b-4 border-sky-100 text-4xl text-sky-500 font-bold'>INFORMACIÓN DE PRODUCTO</h1>

            <Suspense fallback={<Spinner />}>
                <Content params={params} />
            </Suspense>
        </div>
    )
}

const Content = async ({ params }) => {
    await connection()
    const { id } = await params

    const [producto, marcasIdNombre, categoriasIdNombre] = await Promise.all([
        getProducto(id),
        getMarcasIdNombre(),
        getCategoriasIdNombre(),
    ])

    if (!producto) notFound()

    const data = { ...producto, marcasIdNombre, categoriasIdNombre }

    const listaCategorias = (producto.categorias || [])
        .map((item) => item.categoria)
        .filter(Boolean)

    return (
        <>
            <BackLink className="mb-2 self-start size-10 grid place-content-center rounded-full border border-indigo-500 text-indigo-700 bg-indigo-200 hover:bg-indigo-500 hover:text-white hover:cursor-pointer" >
                <ArrowLeft />
            </BackLink>

            <ViewTransition name={`producto-imagen-${data.id}`}>
                <Image
                    src={data.imagenUrl || defaultImage}
                    alt={producto.nombre}
                    width={384}
                    height={320}
                    priority
                    className="w-full max-w-sm h-80 object-cover rounded-xl shadow-md"
                />
            </ViewTransition>

            <div className='flex justify-between mt-10'>

                <div className="flex flex-col gap-4 text-xl">

                    <p className='text-3xl flex items-center gap-2'>
                        <Package className="size-10 shrink-0" />{producto.nombre}
                    </p>
                    <p className='text-slate-400'>Precio: {producto.precio} €</p>
                    <p className='text-slate-400'>Stock: {producto.stock} uds.</p>

                    <p className='font-bold'>Marca</p>
                    <p>
                        {producto.marca?.nombre
                            ? <Link prefetch href={'/marcas/' + producto.marca.id} className='text-sky-500 hover:underline hover:underline-offset-4'>
                                {producto.marca.nombre}
                            </Link>
                            : "(Sin marca)"
                        }
                    </p>

                    <p className='font-bold'>Categorías asignadas</p>
                    {listaCategorias.length > 0
                        ? <ul className='text-left list-disc list-inside text-sky-500'>
                            {listaCategorias.map(categoria => (
                                <Link prefetch href={'/categorias/' + categoria.id} key={categoria.id} className='text-sky-500 hover:underline hover:underline-offset-4'>
                                    <li>{categoria.nombre}</li>
                                </Link>
                            ))}
                        </ul>
                        : "(Sin categorías asignadas)"
                    }
                </div>

                <div className='flex gap-2'>
                    <UpdateProducto data={data} />
                    <DeleteProducto data={data} />
                </div>
            </div >

        </>
    )
}
