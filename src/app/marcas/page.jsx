import { connection } from 'next/server'
import { CardMarca, Card2Marca, CreateMarca, DeleteMarca, UpdateMarca, ViewMarca } from '@/components/marcas'
import { getMarcas, getMarcasSinProductos } from '@/lib/data/marcas'
import { getProductosIdNombre } from '@/lib/data/productos'
import { Suspense } from 'react'
import { List, List2, Table, Spinner } from '@/components/simpleui'
import Link from 'next/link'

export default function Page() {
    return (
        <div className='container mx-auto px-4 py-10 flex flex-col'>

            <h1 className='px-4 pb-2 text-4xl text-purple-500 font-bold border-b-4 border-purple-100'>MARCAS</h1>
            <p className='px-4 mt-2 mb-8 text-slate-500 dark:text-slate-300'>Gestión de marcas (relación 1:N con productos)</p>

            <Suspense fallback={<Spinner />}>
                <Content />
            </Suspense>

            <h2 className='mt-10 text-2xl text-purple-500 font-bold'>MARCAS SIN PRODUCTOS</h2>

            <Suspense fallback={<Spinner />}>
                <SinProductos />
            </Suspense>

        </div>
    )
}

const Content = async () => {
    await connection()
    const [marcas, productosIdNombre] = await Promise.all([
        getMarcas(),
        getProductosIdNombre()
    ])

    const data = (marcas ?? []).map(m => ({ ...m, productosIdNombre }))

    return (
        <List2
            prefix="/marcas"
            card={Card2Marca}
            data={data}
            columns={[
                { name: "nombre", label: "Nombre" },
                { name: "pais", label: "País" }
            ]}
            actions={[
                ViewMarca,
                UpdateMarca,
                DeleteMarca
            ]}
            sort="nombre"
        >
            <div className="flex justify-between">
                <h2 className="text-2xl text-center inline">Marcas registradas ({data.length})</h2>
                <CreateMarca data={{ productosIdNombre: productosIdNombre }} />
            </div>
        </List2>
    )

}

const SinProductos = async () => {
    await connection()
    const marcas = await getMarcasSinProductos()

    return (
        <div className='text-xl'>
            {marcas?.length > 0 ? (
                <ul className='list-disc list-inside'>
                    {marcas.map((marca) => (
                        <li key={marca.id}>
                            <Link prefetch href={"/marcas/" + marca.id} className='text-purple-500 hover:underline hover:underline-offset-4'>
                                {marca.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay marcas sin productos.</p>
            )}
        </div>
    )
}
