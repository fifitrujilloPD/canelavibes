import { ProductoCard } from './ProductoCard'
import { PRODUCTOS, RECOMENDADOS_IDS } from './productosData'
import { productosRecomendadosExcluyendo } from './productoDetalleUtils'

type Props = {
  /** Si se pasa, excluye ese producto del carril y rellena desde catálogo (ficha §15). */
  excludeSlug?: string
  /** Encabezado visible; por defecto el de tienda. */
  titulo?: string
}

/**
 * Rejilla "Recomendaciones para ti": mismas `ProductoCard` que el catálogo.
 * Móvil: 2 columnas; desde 900px: 4 columnas que reparten todo el ancho del bloque.
 */
export function TiendaRecomendaciones({ excludeSlug, titulo }: Props) {
  const productos = excludeSlug
    ? productosRecomendadosExcluyendo(excludeSlug)
    : RECOMENDADOS_IDS.map((id) => PRODUCTOS.find((p) => p.id === id)).filter(
        (p): p is (typeof PRODUCTOS)[number] => Boolean(p),
      )

  const headingId = excludeSlug ? 'producto-reco-heading' : 'tienda-reco-heading'
  const trackId = excludeSlug ? 'producto-reco-track' : 'tienda-reco-track'
  const headingText = titulo ?? 'Recomendaciones para ti'

  if (productos.length === 0) return null

  return (
    <section
      className="tienda-reco"
      data-feature="tienda-recomendaciones"
      aria-labelledby={headingId}
    >
      <header className="tienda-reco__header">
        <h2 id={headingId} className="tienda-reco__title">
          {headingText}
        </h2>
      </header>
      <ul id={trackId} className="tienda-reco__track" role="list">
        {productos.map((p) => (
          <li key={p.id} className="tienda-reco__item">
            <ProductoCard producto={p} />
          </li>
        ))}
      </ul>
    </section>
  )
}
