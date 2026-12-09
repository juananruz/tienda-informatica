'use client'

import { useState } from 'react'
import Image from 'next/image'
import { defaultImage } from '@/lib/constants'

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
