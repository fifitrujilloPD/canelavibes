import type { HeroSlide } from './types'

/**
 * Slides de marca en `public/hero-carousel/`.
 * Los vídeos van repartidos y **nunca** pegados a una foto que comparta la misma escena
 * (p. ej. detalle amarillo / cielo y el vídeo de movimiento natural).
 * Marco A/B: índice 0-based par = A, impar = B.
 */
export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    src: '/hero-carousel/slide-02-textura-tejido-rayas.png',
    alt: 'Textura de tejido crochet a rayas en tonos azul, naranja y crudo',
  },
  {
    src: '/hero-carousel/slide-03-modelo-detalle-amarillo.png',
    alt: 'Detalle de camisa amarilla de crochet sobre fondo azul',
  },
  {
    src: '/hero-carousel/slide-04-textura-hilos.png',
    alt: 'Textura de ovillos de hilo en naranja, verde y tonos fríos',
  },
  {
    src: '/hero-carousel/slide-05-modelo-retrato.png',
    alt: 'Retrato de modelo con top de crochet estilo granny square',
  },
  {
    src: '/hero-carousel/slide-06-textura-bufanda-ochre.png',
    alt: 'Bufanda ochre de crochet sobre maniquí y silla de madera',
  },
  {
    src: '/hero-carousel/hero-video-movimiento-natural.mp4',
    alt: 'Movimiento natural de textil y prendas Canela Vibes',
    media: 'video',
  },
  {
    src: '/hero-carousel/slide-07-modelo-exterior.png',
    alt: 'Modelo con top de crochet multicolor, toma exterior con cielo',
  },
  {
    src: '/hero-carousel/hero-video-producto.mp4',
    alt: 'Vídeo de producto crochet, detalle artesanal',
    media: 'video',
  },
  {
    src: '/hero-carousel/slide-09-modelo-grupo-parque.png',
    alt: 'Tres modelos con prendas crochet caminando en parque urbano',
  },
  {
    src: '/hero-carousel/hero-video-modelo.mp4',
    alt: 'Modelo con look crochet en movimiento',
    media: 'video',
  },
] as const
