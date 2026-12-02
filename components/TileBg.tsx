import { unsplash } from '@/lib/media'

type Props = {
  /** Unsplash photo id (see lib/media.ts), or a path to your own image such as '/tiles/studio.jpg' */
  img: string
  /** Pixel width to request; small tiles don't need large images */
  width?: number
  /** How dark the overlay is, so text on the tile stays readable */
  shade?: 'light' | 'medium' | 'strong'
}

const shades = {
  light: 'from-black/80 via-black/50 to-black/30',
  medium: 'from-black/90 via-black/70 to-black/50',
  strong: 'from-black/95 via-black/85 to-black/70',
}

/**
 * Background photo for a tile/card.
 * The parent needs `relative isolate overflow-hidden` so the photo sits behind
 * the tile's content without changing it.
 */
export default function TileBg({ img, width = 700, shade = 'medium' }: Props) {
  const src = img.startsWith('/') || img.startsWith('http') ? img : unsplash(img, width)
  return (
    <>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className={`absolute inset-0 -z-10 bg-gradient-to-t ${shades[shade]}`} aria-hidden="true" />
    </>
  )
}
