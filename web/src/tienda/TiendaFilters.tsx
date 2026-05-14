import { useEffect, useId, useRef, useState } from 'react'
import { CATEGORIAS, MATERIALES } from './productosData'
import type { CategoriaSlug, MaterialSlug, TiendaFiltros } from './types'
import { formatPrecio } from './catalogoUtils'

type Props = {
  filtros: TiendaFiltros
  catalogoMin: number
  catalogoMax: number
  onChange: (next: Partial<TiendaFiltros>) => void
  onLimpiar: () => void
  activos: number
}

const SHEET_BREAKPOINT_PX = 900

export function TiendaFilters({
  filtros,
  catalogoMin,
  catalogoMax,
  onChange,
  onLimpiar,
  activos,
}: Props) {
  const baseId = useId()
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const mq = window.matchMedia(`(min-width: ${SHEET_BREAKPOINT_PX}px)`)
    const onResize = () => {
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener('change', onResize)
    return () => mq.removeEventListener('change', onResize)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!open) {
      document.body.style.removeProperty('overflow')
      return
    }
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.removeProperty('overflow')
    }
  }, [open])

  const handleCategoria = (slug: CategoriaSlug | null) => {
    onChange({ categoria: slug, page: 1 })
  }

  const handleMaterial = (slug: MaterialSlug, marcado: boolean) => {
    const next = marcado
      ? [...filtros.materiales, slug]
      : filtros.materiales.filter((m) => m !== slug)
    onChange({ materiales: next, page: 1 })
  }

  const handlePrecio = (campo: 'precioMin' | 'precioMax', valor: string) => {
    if (valor === '') {
      onChange({ [campo]: null, page: 1 } as Partial<TiendaFiltros>)
      return
    }
    const n = Number(valor)
    if (!Number.isFinite(n) || n < 0) return
    onChange({ [campo]: Math.round(n), page: 1 } as Partial<TiendaFiltros>)
  }

  return (
    <>
      <button
        type="button"
        className="tienda-filters__trigger"
        aria-expanded={open}
        aria-controls={`${baseId}-panel`}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Filtros</span>
        {activos > 0 ? (
          <span className="tienda-filters__count" aria-label={`${activos} filtros activos`}>
            {activos}
          </span>
        ) : null}
      </button>

      <aside
        ref={panelRef}
        id={`${baseId}-panel`}
        className={`tienda-filters${open ? ' tienda-filters--open' : ''}`}
        aria-label="Filtros de catálogo"
      >
        <div className="tienda-filters__inner">
          <header className="tienda-filters__header">
            <h2 className="tienda-filters__title">Filtros</h2>
            <button
              type="button"
              className="tienda-filters__close"
              aria-label="Cerrar filtros"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>

          <section className="tienda-filters__group" aria-labelledby={`${baseId}-categoria`}>
            <h3 id={`${baseId}-categoria`} className="tienda-filters__group-title">
              Categoría
            </h3>
            <ul className="tienda-filters__chips" role="list">
              <li>
                <button
                  type="button"
                  className={`tienda-filters__chip${filtros.categoria == null ? ' tienda-filters__chip--active' : ''}`}
                  aria-pressed={filtros.categoria == null}
                  onClick={() => handleCategoria(null)}
                >
                  Todas
                </button>
              </li>
              {CATEGORIAS.map((c) => {
                const active = filtros.categoria === c.slug
                return (
                  <li key={c.slug}>
                    <button
                      type="button"
                      className={`tienda-filters__chip${active ? ' tienda-filters__chip--active' : ''}`}
                      aria-pressed={active}
                      onClick={() => handleCategoria(c.slug)}
                    >
                      {c.nombre}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="tienda-filters__group" aria-labelledby={`${baseId}-precio`}>
            <h3 id={`${baseId}-precio`} className="tienda-filters__group-title">
              Precio
            </h3>
            <p className="tienda-filters__hint">
              En catálogo: {formatPrecio(catalogoMin)} – {formatPrecio(catalogoMax)}
            </p>
            <div className="tienda-filters__price">
              <label className="tienda-filters__price-field">
                <span>Mín.</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={10}
                  value={filtros.precioMin ?? ''}
                  placeholder={String(catalogoMin)}
                  onChange={(e) => handlePrecio('precioMin', e.target.value)}
                />
              </label>
              <label className="tienda-filters__price-field">
                <span>Máx.</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={10}
                  value={filtros.precioMax ?? ''}
                  placeholder={String(catalogoMax)}
                  onChange={(e) => handlePrecio('precioMax', e.target.value)}
                />
              </label>
            </div>
          </section>

          <section className="tienda-filters__group" aria-labelledby={`${baseId}-material`}>
            <h3 id={`${baseId}-material`} className="tienda-filters__group-title">
              Material
            </h3>
            <ul className="tienda-filters__checks" role="list">
              {MATERIALES.map((m) => {
                const checked = filtros.materiales.includes(m.slug)
                return (
                  <li key={m.slug}>
                    <label className="tienda-filters__check">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => handleMaterial(m.slug, e.target.checked)}
                      />
                      <span>{m.nombre}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </section>

          <div className="tienda-filters__footer">
            <button
              type="button"
              className="tienda-filters__clear"
              onClick={() => {
                onLimpiar()
                setOpen(false)
              }}
              disabled={activos === 0}
            >
              Limpiar filtros
            </button>
            <button
              type="button"
              className="tienda-filters__apply"
              onClick={() => setOpen(false)}
            >
              Ver resultados
            </button>
          </div>
        </div>
        <button
          type="button"
          className="tienda-filters__backdrop"
          aria-label="Cerrar filtros"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        />
      </aside>
    </>
  )
}
