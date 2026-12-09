'use client'

import { useState } from 'react'
import Image from 'next/image'
import { defaultImage } from '@/lib/constants'

// Igual que <Image> de Next, pero:
//  - carga la foto directamente desde Cloudinary (unoptimized), sin pasar por /_next/image
//  - si la URL falla, muestra la imagen por defecto en vez del icono roto
export default function SafeImage({ src, alt = '', ...props }) {
    const [failedSrc, setFailedSrc] = useState(null)

    const finalSrc = !src || src === failedSrc ? defaultImage : src

    return (
        <Image
            {...props}
            src={finalSrc}
            alt={alt}
            unoptimized
            onError={() => setFailedSrc(src)}
        />
    )
}
