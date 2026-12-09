import { connection } from 'next/server'
import { CardProducto, Card2Producto, CreateProducto, DeleteProducto, UpdateProducto, ViewProducto } from '@/components/productos'
import { getProductos, getProductosSinMarca, getProductosSinCategoria } from '@/lib/data/productos'
import { getMarcasIdNombre } from '@/lib/data/marcas'
import { getCategoriasIdNombre } from '@/lib/data/categorias'
import { Suspense } from 'react'
import { List, List2, Table, Spinner } from '@/components/simpleui'
import Link from 'next/link'

export default function Page() {
    return (
        <div className='container mx-auto px-4 py-10 flex flex-col'>

            <h1 className='px-4 pb-2 text-4xl text-sky-500 font-bold border-b-4 border-sky-100'>PRODUCTOS</h1>
            <p className='px-4 mt-2 mb-8 text-slate-500 dark:text-slate-300'>Catálogo de productos informáticos, marcas y categorías</p>

            <Suspense fallback={<Spinner />}>
                <Content />
            </Suspense>

            <h2 className='mt-10 text-2xl text-sky-500 font-bold'>PRODUCTOS SIN MARCA</h2>

            <Suspense fallback={<Spinner />}>
                <SinMarca />
            </Suspense>

            <h2 className='mt-10 text-2xl text-sky-500 font-bold'>PRODUCTOS SIN CATEGORÍA</h2>

            <Suspense fallback={<Spinner />}>
                <SinCategoria />
            </Suspense>

        </div>
    )
}

const Content = async () => {
    await connection()
    const [productos, marcasIdNombre, categoriasIdNombre] = await Promise.all([
        getProductos(),
        getMarcasIdNombre(),
        getCategoriasIdNombre()
    ])

    const data = (productos ?? []).map(p => ({
        ...p,
        marcaNombre: p.marca?.nombre ?? "",
        marcasIdNombre,
        categoriasIdNombre
    }))

    return (
        <List2
            prefix="/productos"
            card={Card2Producto}
            data={data}
            columns={[
                { name: "nombre", label: "Nombre" },
                { name: "precio", label: "Precio" },
                { name: "stock", label: "Stock" },
                { name: "marcaNombre", label: "Marca" }
            ]}
            actions={[
                ViewProducto,
                UpdateProducto,
                DeleteProducto
            ]}
            sort="nombre"
        >
            <div className="flex justify-between">
                <h2 className="text-2xl text-center inline">Productos registrados ({data.length})</h2>
                <CreateProducto data={{ marcasIdNombre: marcasIdNombre, categoriasIdNombre: categoriasIdNombre }} />
            </div>
        </List2>
    )

}

const SinMarca = async () => {
    await connection()
    const productos = await getProductosSinMarca()

    return (
        <div className='text-xl'>
            {productos?.length ? (
                <ul className='list-disc list-inside'>
                    {productos.map((producto) => (
                        <li key={producto.id}>
                            <Link href={"/productos/" + producto.id} className='text-sky-500 hover:underline hover:underline-offset-4' prefetch>
                                {producto.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay productos sin marca.</p>
            )}
        </div>
    )
}

const SinCategoria = async () => {
    await connection()
    const productos = await getProductosSinCategoria()

    return (
        <div className='text-xl'>
            {productos?.length ? (
                <ul className='list-disc list-inside'>
                    {productos.map((producto) => (
                        <li key={producto.id}>
                            <Link href={"/productos/" + producto.id} className='text-sky-500 hover:underline hover:underline-offset-4' prefetch>
                                {producto.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay productos sin categoría.</p>
            )}
        </div>
    )
}
