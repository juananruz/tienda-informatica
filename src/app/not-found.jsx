import { BackLink } from "@/components/simpleui"
import Image from 'next/image'

function notFound() {
    return (
        <section className="flex flex-col items-center">
            <h1 className="text-blue-400 text-2xl mb-2">
                Página no encontrada
            </h1>
            <p className="text-slate-500 dark:text-slate-300 mb-10">El recurso solicitado no existe.</p>

            <BackLink>
                <Image src="/not-found.webp" alt="Página no encontrada" width={400} height={300} />
            </BackLink>
        </section >
    )
}

export default notFound
