import { useEffect, useRef, useState } from 'react'
import { ProductoCard } from './ProductoCard'
import { PRODUCTOS, RECOMENDADOS_IDS } from './productosData'

/**
 * Carril horizontal "Recomendaciones para ti" (`Features/tienda-catalogo-filtros.md` §6).
 * Scroll-snap nativo + flechas con `aria-controls`. Respeta `prefers-reduced-motion`
 * deshabilitando smooth scroll de los botones.
 */
export function TiendaRecomendaciones() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const productos = RECOMENDADOS_IDS.map((id) => PRODUCTOS.find((p) => p.id === id)).filter(
    (p): p is (typeof PRODUCTOS)[number] => Boolean(p),
  )

  if (productos.length === 0) return null

  const scrollBy = (dir: -1 | 1) => {
    const node = trackRef.current
    if (!node) return
    const step = Math.max(node.clientWidth * 0.8, 240)
    node.scrollBy({ left: dir * step, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      className="tienda-reco"
      data-feature="tienda-recomendaciones"
      aria-labelledby="tienda-reco-heading"
    >
      <header className="tienda-reco__header">
        <h2 id="tienda-reco-heading" className="tienda-reco__title">
          Recomendaciones para ti
        </h2>
        <div className="tienda-reco__nav" aria-hidden={false}>
          <button
            type="button"
            className="tienda-reco__nav-btn"
            aria-label="Desplazar recomendaciones a la izquierda"
            aria-controls="tienda-reco-track"
            onClick={() => scrollBy(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className="tienda-reco__nav-btn"
            aria-label="Desplazar recomendaciones a la derecha"
            aria-controls="tienda-reco-track"
            onClick={() => scrollBy(1)}
          >
            →
          </button>
        </div>
      </header>
      <ul
        ref={trackRef}
        id="tienda-reco-track"
        className="tienda-reco__track"
        role="list"
        tabIndex={0}
      >
        {productos.map((p) => (
          <li key={p.id} className="tienda-reco__item">
            <ProductoCard producto={p} />
          </li>
        ))}
      </ul>
    </section>
  )
}
