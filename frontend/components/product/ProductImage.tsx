'use client'

import Image, { type ImageProps } from 'next/image'
import { useEffect, useState } from 'react'

export const PRODUCT_IMAGE_PLACEHOLDER = '/products/placeholder.svg'

type Props = Omit<ImageProps, 'src' | 'onError'> & {
  src?: string | null
}

function resolveSrc(src?: string | null) {
  const value = (src || '').trim()
  return value || PRODUCT_IMAGE_PLACEHOLDER
}

/** Product image with local placeholder fallback when remote/local load fails. */
export default function ProductImage({ src, alt, ...rest }: Props) {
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
        if (current !== PRODUCT_IMAGE_PLACEHOLDER) {
          setCurrent(PRODUCT_IMAGE_PLACEHOLDER)
        }
      }}
    />
  )
}
