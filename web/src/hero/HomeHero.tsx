import { HeroCarousel } from './HeroCarousel'

/**
 * Ocupa al menos un viewport (`min-h-svh`) para “above the fold” (estilo landing tipo Bungee).
 * Layout unificado: columna + carrusel horizontal en todos los breakpoints.
 */
export function HomeHero() {
  return (
    <header
      className="relative box-border flex min-h-svh w-full min-w-0 max-w-[1920px] flex-col items-stretch gap-0 overflow-x-clip px-4 pb-8 pt-20 sm:overflow-visible sm:p-8 sm:pt-[105px] lg:h-screen"
      data-feature="home-hero"
    >
      <div
        className="mx-auto flex h-full w-full min-h-0 min-w-0 max-w-full flex-1 flex-col items-center justify-between gap-0"
        data-hero-grid
      >
        <div className="flex w-full min-w-0 max-w-full flex-col items-center justify-start gap-6 px-0 pb-10 sm:gap-8 sm:pb-16 lg:max-w-none">
          <h1 className="m-0 flex w-full min-w-0 max-w-full flex-col items-center justify-center gap-1 text-center [font-family:var(--font-serif)] md:flex-row md:flex-wrap md:justify-center md:gap-x-3 md:gap-y-0">
            <span className="block min-w-0 max-w-full shrink text-[clamp(5rem,5vw+3.25rem,7.5rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[#2b2c36]">
              Canela
            </span>
            <span className="block min-w-0 max-w-full shrink text-[clamp(5rem,5vw+3.25rem,7.5rem)] font-light italic leading-tight tracking-[-0.03em] text-[#2b2c36] md:mt-1">
              vibes
            </span>
          </h1>
          <div className="flex w-full max-w-xl min-w-0 justify-center px-0 sm:px-0">
            <p className="m-0 max-w-full text-center text-pretty text-base font-medium leading-relaxed text-[#757575] [font-family:var(--font-sans)] sm:text-lg sm:leading-8">
              Somos una marca colombiana estilo boutique dedicada a crear entre hilos y color.
            </p>
          </div>
        </div>

        <div
          className="h-auto w-full min-w-0 max-w-full min-h-0 shrink-0"
          data-hero-carousel-wrap
        >
          <HeroCarousel />
        </div>
      </div>
    </header>
  )
}
