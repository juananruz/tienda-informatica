import { connection } from 'next/server'
import { CardCategoria, Card2Categoria, CreateCategoria, DeleteCategoria, UpdateCategoria, ViewCategoria } from '@/components/categorias'
import { getCategorias, getCategoriasSinProductos } from '@/lib/data/categorias'
import { getProductosIdNombre } from '@/lib/data/productos'
import { Suspense } from 'react'
import { List, List2, Table, Spinner } from '@/components/simpleui'
import Link from 'next/link'

export default function Page() {
    return (
        <div className='container mx-auto px-4 py-10 flex flex-col'>

            <h1 className='px-4 pb-2 text-4xl text-emerald-500 font-bold border-b-4 border-emerald-100'>CATEGORÍAS</h1>
            <p className='px-4 mt-2 mb-8 text-slate-500 dark:text-slate-300'>Familias de componentes (relación N:M con productos)</p>

            <Suspense fallback={<Spinner />}>
                <Content />
            </Suspense>

            <h2 className='mt-10 text-2xl text-emerald-500 font-bold'>CATEGORÍAS SIN PRODUCTOS</h2>

            <Suspense fallback={<Spinner />}>
                <SinProductos />
            </Suspense>

        </div>
    )
}

const Content = async () => {
    await connection()
    const [categorias, productosIdNombre] = await Promise.all([
        getCategorias(),
        getProductosIdNombre()
    ])

    const data = (categorias ?? []).map(c => ({ ...c, productosIdNombre }))

    return (
        <List2
            prefix="/categorias"
            card={Card2Categoria}
            data={data}
            columns={[
                { name: "nombre", label: "Nombre" },
                { name: "descripcion", label: "Descripción" }
            ]}
            actions={[
                ViewCategoria,
                UpdateCategoria,
                DeleteCategoria
            ]}
            sort="nombre"
        >
            <div className="flex justify-between">
                <h2 className="text-2xl text-center inline">Categorías registradas ({data.length})</h2>
                <CreateCategoria data={{ productosIdNombre: productosIdNombre }} />
            </div>
        </List2>
    )

}

const SinProductos = async () => {
    await connection()
    const categorias = await getCategoriasSinProductos()

    return (
        <div className='text-xl'>
            {categorias?.length > 0 ? (
                <ul className='list-disc list-inside'>
                    {categorias.map((categoria) => (
                        <li key={categoria.id}>
                            <Link prefetch href={"/categorias/" + categoria.id} className='text-emerald-500 hover:underline hover:underline-offset-4'>
                                {categoria.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay categorías sin productos.</p>
            )}
        </div>
    )
}
