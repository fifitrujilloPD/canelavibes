import { Link } from 'react-router-dom'
import { useCarrito } from '../carrito/CarritoContext'
import { CartIcon } from '../icons/CartIcon'
import type { Producto } from './types'
import { CATEGORIAS } from './productosData'
import { formatPrecio } from './catalogoUtils'

const CATEGORIA_LABEL = new Map(CATEGORIAS.map((c) => [c.slug, c.nombre]))

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e1e1e]'

type Props = {
  producto: Producto
}

/**
 * Tarjeta resumida de producto (rejilla `/tienda` y carril de recomendaciones).
 *
 * Raíz: `<article class="tienda-card">` (no un `<a>` envolviendo toda la tarjeta) para poder
 * incluir el botón de carrito sin anidar interactivos. CTA principal: enlaces a ficha;
 * acceso rápido: agregar al carrito.
 */
export function ProductoCard({ producto }: Props) {
  const { agregar } = useCarrito()
  const categoriaLabel = CATEGORIA_LABEL.get(producto.categoria) ?? producto.categoria
  const href = `/producto/${producto.slug}`

  return (
    <article className="tienda-card group" data-feature="producto-card">
      <Link
        to={href}
        className={`tienda-card__media-link ${focusRing}`}
        aria-label={`Ver ${producto.nombre} — ${formatPrecio(producto.precio)} (${categoriaLabel})`}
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
      </Link>
      <div className="tienda-card__body">
        <Link to={href} className={`tienda-card__title-link ${focusRing}`}>
          <h3 className="tienda-card__title">{producto.nombre}</h3>
        </Link>
        <div className="tienda-card__meta">
          <p className="tienda-card__price">{formatPrecio(producto.precio)}</p>
          <button
            type="button"
            className="tienda-card__cart-btn"
            onClick={() => agregar(producto)}
            aria-label={`Agregar al carrito: ${producto.nombre}`}
          >
            <CartIcon size={18} className="tienda-card__cart-icon" />
          </button>
        </div>
      </div>
    </article>
  )
}
