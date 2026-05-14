type Props = {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

/**
 * Lista compacta de páginas con elipsis (estilo del referente `docs/references/tienda-catalogo-ui-ref.png`).
 * Conserva filtros porque el callback solo modifica `page` en el estado global.
 */
export function TiendaPaginacion({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null

  const items = construirPaginas(page, totalPages)

  return (
    <nav className="tienda-paginacion" aria-label="Paginación de catálogo">
      <button
        type="button"
        className="tienda-paginacion__nav"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page <= 1}
        aria-label="Página anterior"
      >
        ← Anterior
      </button>
      <ul className="tienda-paginacion__list" role="list">
        {items.map((it, idx) =>
          it === 'ellipsis' ? (
            <li key={`gap-${idx}`} className="tienda-paginacion__ellipsis" aria-hidden>
              …
            </li>
          ) : (
            <li key={it}>
              <button
                type="button"
                className={`tienda-paginacion__item${
                  it === page ? ' tienda-paginacion__item--active' : ''
                }`}
                aria-current={it === page ? 'page' : undefined}
                onClick={() => onChange(it)}
              >
                {it}
              </button>
            </li>
          ),
        )}
      </ul>
      <button
        type="button"
        className="tienda-paginacion__nav"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
        aria-label="Página siguiente"
      >
        Siguiente →
      </button>
    </nav>
  )
}

function construirPaginas(actual: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  const out: Array<number | 'ellipsis'> = [1]
  const rango = new Set<number>()
  for (let i = actual - 1; i <= actual + 1; i++) {
    if (i > 1 && i < total) rango.add(i)
  }
  const ordenados = [...rango].sort((a, b) => a - b)
  let prev = 1
  for (const n of ordenados) {
    if (n - prev > 1) out.push('ellipsis')
    out.push(n)
    prev = n
  }
  if (total - prev > 1) out.push('ellipsis')
  out.push(total)
  return out
}
