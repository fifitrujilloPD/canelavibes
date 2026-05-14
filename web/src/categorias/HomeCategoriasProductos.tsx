import { Link } from 'react-router-dom'
import './homeCategoriasProductos.css'
import { CATEGORIA_CARDS } from './categoriasData'

const ACCENT = '#2a4d3f'

type CardProps = {
  nombre: string
  href: string
  imagenSrc: string
  imagenAlt: string
  destacada: boolean
}

function CategoriaCard({ nombre, href, imagenSrc, imagenAlt, destacada }: CardProps) {
  return (
    <Link
      to={href}
      className="category-card group box-border flex min-h-0 min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#e5e4e7] bg-white shadow-none transition-[border-color,box-shadow] duration-200 ease-out hover:border-[#3b3c48]/22 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a4d3f]"
      aria-label={`${nombre} — ver categoría en tienda`}
    >
      <div className="category-card__media relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-t-[24px] bg-[#fafafa]">
        <img
          src={imagenSrc}
          alt={imagenAlt}
          className="size-full rounded-[12px] object-cover"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
      <div
        className={`flex min-h-0 w-full min-w-0 flex-1 flex-col rounded-b-[24px] bg-white [font-family:var(--font-sans)] ${
          destacada ? 'gap-2 px-6 py-6 sm:gap-2.5 sm:px-8 sm:py-8' : 'gap-1.5 px-4 py-4 sm:px-5 sm:py-5'
        }`}
      >
        <h3
          className={`m-0 text-left leading-[1.2] tracking-[-0.02em] text-[#2b2c36] [font-family:var(--font-sans)] ${
            destacada
              ? 'font-bold text-xl sm:text-2xl md:text-[1.75rem]'
              : 'line-clamp-3 text-[18px] font-semibold leading-snug'
          }`}
        >
          {nombre}
        </h3>
      </div>
    </Link>
  )
}

export function HomeCategoriasProductos() {
  if (CATEGORIA_CARDS.length === 0) {
    return null
  }

  return (
    <section
      className="box-border w-full min-w-0 max-w-full pt-10 sm:pt-12"
      data-feature="home-categorias-productos"
      aria-labelledby="home-categorias-heading"
      style={{ ['--color-category-accent' as string]: ACCENT }}
    >
      {/* TODO(rutas): confirmar slugs y base `/tienda` con OpenAPI / router cuando existan. */}
      <div className="mx-auto flex w-full min-w-0 max-w-full flex-col gap-8 lg:items-stretch lg:gap-10">
        <div className="flex min-w-0 flex-col gap-3">
          <h2
            id="home-categorias-heading"
            className="m-0 text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#3b3c48] [font-family:var(--font-sans)] sm:text-4xl lg:text-5xl"
          >
            Descubre tu estilo
            <br />
            hecho a mano.
          </h2>
        </div>
        <div className="grid min-w-0 w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CATEGORIA_CARDS.map((c) => (
            <div key={c.id} className="min-w-0">
              <CategoriaCard
                nombre={c.nombre}
                href={c.href}
                imagenSrc={c.imagenSrc}
                imagenAlt={c.imagenAlt}
                destacada={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
