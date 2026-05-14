import { Link } from 'react-router-dom'
import type { Producto } from './types'
import { CATEGORIAS } from './productosData'
import { formatPrecio } from './catalogoUtils'

const CATEGORIA_LABEL = new Map(CATEGORIAS.map((c) => [c.slug, c.nombre]))

type Props = {
  producto: Producto
}

/**
 * Tarjeta resumida de producto (rejilla `/tienda` y carril de recomendaciones).
 *
 * Alineada a `architecture/system-design.md` §6 (imagen dominante,
 * precio en Geist, hover con transición corta §7) y `Features/tienda-catalogo-filtros.md`
 * (sin ratings inventados, una sola CTA en MVP).
 */
export function ProductoCard({ producto }: Props) {
  const categoriaLabel = CATEGORIA_LABEL.get(producto.categoria) ?? producto.categoria
  return (
    <Link
      to={`/producto/${producto.slug}`}
      className="tienda-card group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e1e1e]"
      aria-label={`${producto.nombre} — ${formatPrecio(producto.precio)} (${categoriaLabel})`}
    >
      <div className="tienda-card__media">
        <span className="tienda-card__badge" aria-hidden>
          {categoriaLabel}
        </span>
        <img
          src={producto.imagenSrc}
          alt={producto.imagenAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
      <div className="tienda-card__body">
        <h3 className="tienda-card__title">{producto.nombre}</h3>
        <p className="tienda-card__price">{formatPrecio(producto.precio)}</p>
      </div>
    </Link>
  )
}
