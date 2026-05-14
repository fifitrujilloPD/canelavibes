import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCarrito } from '../carrito/CarritoContext'
import { CartIcon } from '../icons/CartIcon'
import { CATEGORIAS, MATERIALES } from '../tienda/productosData'
import { formatPrecio } from '../tienda/catalogoUtils'
import {
  descripcionProducto,
  getProductoBySlug,
  imagenesGaleria,
} from '../tienda/productoDetalleUtils'
import { TiendaRecomendaciones } from '../tienda/TiendaRecomendaciones'
import '../tienda/tienda.css'

const CATEGORIA_LABEL = new Map(CATEGORIAS.map((c) => [c.slug, c.nombre]))
const MATERIAL_LABEL = new Map(MATERIALES.map((m) => [m.slug, m.nombre]))

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e1e1e]'

function altGaleria(producto: { nombre: string; imagenAlt: string }, index: number): string {
  if (index === 0 && producto.imagenAlt.trim()) return producto.imagenAlt.trim()
  return `${producto.nombre} — vista ${index + 1}`
}

export function ProductoDetallePage() {
  const { slug } = useParams<{ slug: string }>()
  const { agregar, cantidadTotal } = useCarrito()
  const producto = useMemo(() => getProductoBySlug(slug), [slug])
  const galeria = useMemo(() => (producto ? imagenesGaleria(producto) : []), [producto])
  const [idxFoto, setIdxFoto] = useState(0)

  useEffect(() => {
    setIdxFoto(0)
  }, [slug])

  useEffect(() => {
    if (producto) {
      document.title = `${producto.nombre} · Canela Vibes`
    } else {
      document.title = 'Producto no encontrado · Canela Vibes'
    }
  }, [producto])

  if (!producto) {
    return (
      <main
        className="producto-detalle-page producto-detalle-page--empty mx-auto box-border flex min-h-svh w-full min-w-0 max-w-[1280px] flex-col bg-white px-4 pb-24 pt-[calc(80px+32px)] sm:px-6 lg:px-8"
        data-feature="producto-detalle"
      >
        <h1 className="producto-detalle__empty-title [font-family:var(--font-serif)] text-2xl text-[#1e1e1e]">
          Producto no encontrado
        </h1>
        <p className="producto-detalle__empty-text mt-2 max-w-md text-sm text-[#5a6271] [font-family:var(--font-sans)]">
          No hay una ficha para esta ruta. Puede que el enlace esté desactualizado o el producto ya no esté en el
          catálogo.
        </p>
        <Link
          to="/tienda"
          className={`producto-detalle__empty-cta mt-6 inline-flex w-fit items-center justify-center rounded-full border border-[#1e1e1e] bg-[#1e1e1e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2b2c36] [font-family:var(--font-sans)] ${focusRing}`}
        >
          Volver a la tienda
        </Link>
      </main>
    )
  }

  const categoriaNombre = CATEGORIA_LABEL.get(producto.categoria) ?? producto.categoria
  const materialesNombres = producto.materiales.map((m) => MATERIAL_LABEL.get(m) ?? m)
  const descripcion = descripcionProducto(producto)
  const puedeComprar = producto.disponible !== false
  const fotoPrincipal = galeria[Math.min(idxFoto, galeria.length - 1)] ?? producto.imagenSrc

  return (
    <main
      className="producto-detalle-page mx-auto box-border flex min-h-svh w-full min-w-0 max-w-[1280px] flex-col bg-white pb-16 pt-[calc(80px+24px)] sm:pb-20"
      data-feature="producto-detalle"
    >
      <div className="producto-detalle__wrap px-4 sm:px-6 lg:px-8">
        <nav className="producto-detalle__migas" aria-label="Migas de pan">
          <ol className="producto-detalle__migas-list">
            <li className="producto-detalle__migas-item">
              <Link to="/" className={`producto-detalle__migas-link ${focusRing}`}>
                Inicio
              </Link>
            </li>
            <li className="producto-detalle__migas-sep" aria-hidden>
              /
            </li>
            <li className="producto-detalle__migas-item">
              <Link to="/tienda" className={`producto-detalle__migas-link ${focusRing}`}>
                Tienda
              </Link>
            </li>
            <li className="producto-detalle__migas-sep" aria-hidden>
              /
            </li>
            <li className="producto-detalle__migas-item producto-detalle__migas-item--current">
              <span aria-current="page">{producto.nombre}</span>
            </li>
          </ol>
        </nav>

        <div className="producto-detalle__grid">
          <div className="producto-detalle__gallery">
            <div className="producto-detalle__hero-img">
              <img
                src={fotoPrincipal}
                alt={altGaleria(producto, idxFoto)}
                decoding="async"
              />
            </div>
            {galeria.length > 1 ? (
              <ul className="producto-detalle__thumbs" role="list">
                {galeria.map((src, i) => (
                  <li key={`${src}-${i}`}>
                    <button
                      type="button"
                      className={`producto-detalle__thumb ${i === idxFoto ? 'producto-detalle__thumb--selected' : ''}`}
                      onClick={() => setIdxFoto(i)}
                      aria-label={`Ver imagen ${i + 1} de ${galeria.length}`}
                      aria-pressed={i === idxFoto}
                    >
                      <img src={src} alt="" decoding="async" draggable={false} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="producto-detalle__panel">
            <div className="producto-detalle__meta-row">
              <p className="producto-detalle__categoria">{categoriaNombre}</p>
              {producto.sku ? (
                <p className="producto-detalle__sku" aria-label={`Referencia ${producto.sku}`}>
                  {producto.sku}
                </p>
              ) : null}
            </div>
            <h1 className="producto-detalle__title">{producto.nombre}</h1>
            <p className="producto-detalle__precio">{formatPrecio(producto.precio)}</p>
            <p
              className={`producto-detalle__stock ${puedeComprar ? 'producto-detalle__stock--ok' : 'producto-detalle__stock--no'}`}
            >
              {puedeComprar ? 'Disponible' : 'No disponible por ahora'}
            </p>

            <div className="producto-detalle__block">
              <h2 className="producto-detalle__h2">Descripción</h2>
              <p className="producto-detalle__body">{descripcion}</p>
            </div>

            <div className="producto-detalle__block">
              <h2 className="producto-detalle__h2">Materiales</h2>
              <ul className="producto-detalle__list">
                {materialesNombres.map((nombre) => (
                  <li key={nombre}>{nombre}</li>
                ))}
              </ul>
            </div>

            {producto.cuidados ? (
              <div className="producto-detalle__block">
                <h2 className="producto-detalle__h2">Cuidados</h2>
                <p className="producto-detalle__body">{producto.cuidados}</p>
              </div>
            ) : null}

            {producto.tallas?.length ? (
              <div className="producto-detalle__block">
                <h2 className="producto-detalle__h2">Talla / formato</h2>
                <ul className="producto-detalle__chips" role="list">
                  {producto.tallas.map((t) => (
                    <li key={t}>
                      <span className="producto-detalle__chip">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="producto-detalle__cta-row">
              <button
                type="button"
                className="producto-detalle__cta"
                disabled={!puedeComprar}
                onClick={() => puedeComprar && agregar(producto)}
              >
                <CartIcon size={20} className="producto-detalle__cta-icon" aria-hidden />
                Añadir al carrito
              </button>
              {cantidadTotal > 0 ? (
                <Link
                  to="/carrito"
                  className={`producto-detalle__ver-carrito ${focusRing}`}
                >
                  Ver carrito ({cantidadTotal})
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <TiendaRecomendaciones excludeSlug={producto.slug} titulo="Recomendados para ti" />
    </main>
  )
}
