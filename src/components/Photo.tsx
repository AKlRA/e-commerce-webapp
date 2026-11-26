import type { CSSProperties } from 'react'

interface Props {
  src: string
  alt: string
  className?: string
  /** CSS object-position, e.g. "50% 30%" */
  focus?: string
  /** zoom factor for detail crops */
  zoom?: number
  eager?: boolean
}

/** A cover-fit photo that fills its (aspect-ratio-sized) parent. */
export default function Photo({ src, alt, className, focus, zoom, eager }: Props) {
  const style: CSSProperties = {}
  if (focus) style.objectPosition = focus
  if (zoom) {
    style.transform = `scale(${zoom})`
    style.transformOrigin = focus ?? 'center'
  }
  return (
    <img
      className={`photo ${className ?? ''}`}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={style}
    />
  )
}
