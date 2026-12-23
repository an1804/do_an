'use client'

import Image, { type ImageProps } from 'next/image'
import { useEffect, useState } from 'react'

export const BANNER_IMAGE_PLACEHOLDER = '/banners/placeholder.svg'

type Props = Omit<ImageProps, 'src' | 'onError'> & {
  src?: string | null
}

function resolveSrc(src?: string | null) {
  const value = (src || '').trim()
  return value || BANNER_IMAGE_PLACEHOLDER
}

/** Local banner/hero image with placeholder fallback (avoids blank white frames). */
export default function SafeBannerImage({ src, alt, ...rest }: Props) {
  const [current, setCurrent] = useState(resolveSrc(src))

  useEffect(() => {
    setCurrent(resolveSrc(src))
  }, [src])

  return (
    <Image
      {...rest}
      src={current}
      alt={alt}
      unoptimized
      onError={() => {
        if (current !== BANNER_IMAGE_PLACEHOLDER) {
          setCurrent(BANNER_IMAGE_PLACEHOLDER)
        }
      }}
    />
  )
}
