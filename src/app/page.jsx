import { Spinner } from '@/components/simpleui';
import prisma from '@/lib/prisma';
import { ArrowRight, Layers, Package, Tags } from 'lucide-react';
import Link from "next/link";
import { Suspense } from 'react';
import { cacheTag } from 'next/cache';

function CardIcon({ children }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">

      <header className="mb-12">

        <h1 className="text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-200 md:text-5xl">
          Tienda de Informática
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-300">
          Selecciona una caja para acceder directamente a su gestión.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        <Link
          href="/productos"
          className="group rounded-2xl border border-slate-200 bg-white dark:bg-zinc-700 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
        >

          <div className='flex gap-4 items-center'>
            <CardIcon>
              <Package />
            </CardIcon>

            <Suspense fallback={<Spinner color="text-slate-500" />}>
              <TotalProductos />
            </Suspense>

            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 group-hover:text-sky-500">
              Productos
            </h2>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">
            Ver catálogo, precios, stock, marca y categorías asignadas.
          </p>

          <span className="mt-5 inline-flex items-center text-md font-semibold text-sky-500">
            Acceder
            <span className="ml-2 transition-transform group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </span>
        </Link>

        <Link
          href="/marcas"
          className="group rounded-2xl border border-slate-200 bg-white dark:bg-zinc-700 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
        >

          <div className='flex gap-4 items-center'>
            <CardIcon>
              <Tags />
            </CardIcon>

            <Suspense fallback={<Spinner color="text-slate-500" />}>
              <TotalMarcas />
            </Suspense>

            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 group-hover:text-purple-600">
              Marcas (1:N)
            </h2>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">
            Consultar fabricantes y productos vinculados a cada marca.
          </p>

          <span className="mt-5 inline-flex items-center text-md font-semibold text-purple-500">
            Acceder
            <span className="ml-2 transition-transform group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </span>
        </Link>

        <Link
          href="/categorias"
          className="group rounded-2xl border border-slate-200 bg-white dark:bg-zinc-700 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
        >

          <div className='flex gap-4 items-center'>
            <CardIcon>
              <Layers />
            </CardIcon>

            <Suspense fallback={<Spinner color="text-slate-500" />}>
              <TotalCategorias />
            </Suspense>

            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600">
              Categorías (N:M)
            </h2>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">
            Explorar familias de componentes y productos asociados.
          </p>

          <span className="mt-5 inline-flex items-center text-md font-semibold text-emerald-500">
            Acceder
            <span className="ml-2 transition-transform group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </span>
        </Link>
      </section>
    </main>
  );
}

const TotalProductos = async () => {
  'use cache'
  cacheTag('productos')

  const productos = await prisma.producto.count();
  return (
    <p className='font-bold text-4xl'>{productos}</p>
  )
}

const TotalMarcas = async () => {
  'use cache'
  cacheTag('marcas')

  const marcas = await prisma.marca.count();
  return (
    <p className='font-bold text-4xl'>{marcas}</p>
  )
}

const TotalCategorias = async () => {
  'use cache'
  cacheTag('categorias')

  const categorias = await prisma.categoria.count();
  return (
    <p className='font-bold text-4xl'>{categorias}</p>
  )
}
