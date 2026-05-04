import './heroCarousel.css'
import { HERO_SLIDES } from './slides'
import type { HeroSlide } from './types'

/**
 * Secuencia base que se repite 1:1 para permitir un bucle continuo
 * con translateX(-50%) sin saltos visuales al reiniciar la animación.
 */
const baseTrack = [...HERO_SLIDES]
const loop = [...baseTrack, ...baseTrack]

/** Carrusel horizontal en todos los breakpoints. */
export function HeroCarousel() {
  return (
    <div
      className="carousel-container w-full min-w-0 [contain:inline-size]"
      data-feature="home-hero-carousel"
      role="region"
      aria-label="Carrusel de fotos y vídeos de Canela Vibes"
    >
      <div className="hero-marquee overflow-hidden">
        <ul
          className="hero-strip hero-strip--play list-none flex w-max flex-row items-stretch gap-2 p-0"
          data-carousel-track
        >
          {loop.map((s, i) => {
            const originalIndex = i % baseTrack.length
            const pattern = originalIndex % 2 === 0 ? 'a' : 'b'

            return (
              <li
                key={`${s.alt}-${i}`}
                className="h-[min(52dvh,380px)] w-[132px] shrink-0 min-[400px]:h-[420px] min-[400px]:w-[150px] sm:h-[500px] sm:w-[180px]"
              >
                <SlideMedia slide={s} pattern={pattern} />
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

/** Patrón intercalado: A = TL+BR 80px; B = TR+BL 80px. */
const slideFrameRadius = {
  a: 'rounded-tl-[80px] rounded-tr-[0] rounded-br-[80px] rounded-bl-[0]',
  b: 'rounded-tl-[0] rounded-tr-[80px] rounded-br-[0] rounded-bl-[80px]',
} as const

function SlideMedia({ slide, pattern }: { slide: HeroSlide; pattern: 'a' | 'b' }) {
  const isVideo = slide.media === 'video'

  return (
    <div
      className={`h-full w-full overflow-hidden border border-[#e5e4e7] bg-[#fafafa] [box-shadow:none] ${slideFrameRadius[pattern]}`}
    >
      {isVideo ? (
        <video
          className="size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          aria-label={slide.alt}
          title={slide.alt}
          draggable={false}
        >
          <source src={slide.src} type="video/mp4" />
        </video>
      ) : (
        <img
          src={slide.src}
          alt={slide.alt}
          className="size-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />
      )}
    </div>
  )
}
