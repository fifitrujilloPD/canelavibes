import { useEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TiendaHero } from '../tienda/TiendaHero'
import { TiendaFilters } from '../tienda/TiendaFilters'
import { TiendaPaginacion } from '../tienda/TiendaPaginacion'
import { TiendaRecomendaciones } from '../tienda/TiendaRecomendaciones'
import { ProductoCard } from '../tienda/ProductoCard'
import { PRODUCTOS, CATEGORIAS } from '../tienda/productosData'
import {
  PRODUCTOS_POR_PAGINA,
  aplicarFiltros,
  filtrosToSearchParams,
  paginar,
  parseFiltrosFromSearchParams,
  precioMinMax,
} from '../tienda/catalogoUtils'
import type { TiendaFiltros } from '../tienda/types'
import '../tienda/tienda.css'

const CATEGORIA_LABEL = new Map(CATEGORIAS.map((c) => [c.slug, c.nombre]))

function contarActivos(f: TiendaFiltros): number {
  let n = 0
  if (f.categoria) n += 1
  if (f.precioMin != null) n += 1
  if (f.precioMax != null) n += 1
  n += f.materiales.length
  if (f.q.trim() !== '') n += 1
  return n
}

export function TiendaPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filtros = useMemo(() => parseFiltrosFromSearchParams(searchParams), [searchParams])

  const resultados = useMemo(() => aplicarFiltros(PRODUCTOS, filtros), [filtros])
  const pagina = useMemo(
    () => paginar(resultados, filtros.page, PRODUCTOS_POR_PAGINA),
    [resultados, filtros.page],
  )
  const catalogoRango = useMemo(() => precioMinMax(PRODUCTOS), [])
  const activos = contarActivos(filtros)

  const listaRef = useRef<HTMLDivElement>(null)
  const primeraRender = useRef(true)
  useEffect(() => {
    if (primeraRender.current) {
      primeraRender.current = false
      return
    }
    listaRef.current?.focus({ preventScroll: false })
  }, [pagina.page])

  const actualizar = (parcial: Partial<TiendaFiltros>) => {
    const next: TiendaFiltros = { ...filtros, ...parcial }
    setSearchParams(filtrosToSearchParams(next), { replace: false })
  }

  const limpiar = () => {
    setSearchParams(new URLSearchParams(), { replace: false })
  }

  const onBuscar = (q: string) => {
    actualizar({ q, page: 1 })
  }

  return (
    <main className="tienda-page mx-auto box-border flex min-h-svh w-full min-w-0 max-w-[1920px] flex-col bg-white">
      <TiendaHero qInicial={filtros.q} totalResultados={resultados.length} onBuscar={onBuscar} />

      <div className="tienda-page__body">
        <div className="tienda-page__layout">
          <TiendaFilters
            filtros={filtros}
            catalogoMin={catalogoRango.min}
            catalogoMax={catalogoRango.max}
            onChange={actualizar}
            onLimpiar={limpiar}
            activos={activos}
          />

          <div className="tienda-page__results">
            <div className="tienda-page__results-head">
              <p className="tienda-page__count" aria-live="polite">
                {pagina.total === 0
                  ? 'Sin resultados'
                  : pagina.total === 1
                  ? '1 producto'
                  : `${pagina.total} productos`}
                {filtros.categoria ? (
                  <> en <strong>{CATEGORIA_LABEL.get(filtros.categoria)}</strong></>
                ) : null}
                {filtros.q.trim() !== '' ? (
                  <> para “<strong>{filtros.q}</strong>”</>
                ) : null}
              </p>
              {activos > 0 ? (
                <button type="button" className="tienda-page__clear" onClick={limpiar}>
                  Limpiar filtros
                </button>
              ) : null}
            </div>

            {pagina.total === 0 ? (
              <div className="tienda-page__empty" role="status">
                <p className="tienda-page__empty-title">No encontramos productos con esos filtros</p>
                <p className="tienda-page__empty-text">
                  Prueba con menos filtros o vuelve al catálogo completo.
                </p>
                <button type="button" className="tienda-page__empty-cta" onClick={limpiar}>
                  Ver todo el catálogo
                </button>
              </div>
            ) : (
              <>
                <div
                  ref={listaRef}
                  className="tienda-page__grid"
                  tabIndex={-1}
                  aria-label="Listado de productos"
                >
                  {pagina.items.map((p) => (
                    <ProductoCard key={p.id} producto={p} />
                  ))}
                </div>
                <TiendaPaginacion
                  page={pagina.page}
                  totalPages={pagina.totalPages}
                  onChange={(page) => actualizar({ page })}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <TiendaRecomendaciones />
    </main>
  )
}
