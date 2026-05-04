/**
 * MVP estático — enlaces provisionales hasta routing/API (`Spec/api_spec.md`).
 * Imágenes: assets de marca ya en `public/hero-carousel/` (solo preview visual).
 */
export type CategoriaCard = {
  id: string
  slug: string
  nombre: string
  /** Ruta provisional tienda + categoría */
  href: string
  imagenSrc: string
  /** Vacío: el nombre visible cumple el criterio de accesibilidad del feature */
  imagenAlt: string
  destacada: boolean
}

export const CATEGORIA_CARDS: readonly CategoriaCard[] = [
  {
    id: 'tops-y-sacos',
    slug: 'tops-y-sacos',
    nombre: 'Tops y sacos',
    href: '/tienda?categoria=tops-y-sacos',
    imagenSrc: '/hero-carousel/slide-02-textura-tejido-rayas.png',
    imagenAlt: '',
    destacada: false,
  },
  {
    id: 'vestidos',
    slug: 'vestidos',
    nombre: 'Vestidos',
    href: '/tienda?categoria=vestidos',
    imagenSrc: '/hero-carousel/slide-05-modelo-retrato.png',
    imagenAlt: '',
    destacada: false,
  },
  {
    id: 'accesorios',
    slug: 'accesorios',
    nombre: 'Accesorios',
    href: '/tienda?categoria=accesorios',
    imagenSrc: '/hero-carousel/slide-04-textura-hilos.png',
    imagenAlt: '',
    destacada: false,
  },
  {
    id: 'vestidos-de-bano',
    slug: 'vestidos-de-bano',
    nombre: 'Vestidos de baño',
    href: '/tienda?categoria=vestidos-de-bano',
    imagenSrc: '/hero-carousel/slide-06-textura-bufanda-ochre.png',
    imagenAlt: '',
    destacada: false,
  },
] as const
