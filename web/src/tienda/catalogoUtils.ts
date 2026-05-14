/**
 * Helpers de filtrado y URL para la tienda (`Spec/produtc.md` §14).
 *
 * - Parámetros: `categoria`, `precio_min`, `precio_max`, `material` (repetible),
 *   `q`, `page`. Sin filtros: URL limpia.
 * - Semántica de combinación: AND entre ejes; OR dentro de `material`.
 */
import type {
  CategoriaSlug,
  MaterialSlug,
  Producto,
  TiendaFiltros,
} from './types'
import { CATEGORIAS, MATERIALES } from './productosData'

const CATEGORIA_SLUGS = new Set<string>(CATEGORIAS.map((c) => c.slug))
const MATERIAL_SLUGS = new Set<string>(MATERIALES.map((m) => m.slug))

export const PRODUCTOS_POR_PAGINA = 9

function parseNumeroPositivo(value: string | null): number | null {
  if (value == null || value.trim() === '') return null
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : null
}

export function parseFiltrosFromSearchParams(params: URLSearchParams): TiendaFiltros {
  const categoriaRaw = params.get('categoria')
  const categoria =
    categoriaRaw && CATEGORIA_SLUGS.has(categoriaRaw)
      ? (categoriaRaw as CategoriaSlug)
      : null

  const precioMin = parseNumeroPositivo(params.get('precio_min'))
  const precioMaxRaw = parseNumeroPositivo(params.get('precio_max'))
  let precioMax = precioMaxRaw
  if (precioMin != null && precioMax != null && precioMin > precioMax) {
    // `Spec/produtc.md` §14.2.1: validación cliente — si min > max, ignoramos max
    precioMax = null
  }

  const materialesRaw = params.getAll('material')
  const materiales: MaterialSlug[] = []
  const vistos = new Set<string>()
  for (const slug of materialesRaw) {
    if (MATERIAL_SLUGS.has(slug) && !vistos.has(slug)) {
      vistos.add(slug)
      materiales.push(slug as MaterialSlug)
    }
  }

  const q = (params.get('q') ?? '').slice(0, 80)

  const pageRaw = parseNumeroPositivo(params.get('page'))
  const page = pageRaw != null && pageRaw >= 1 ? Math.floor(pageRaw) : 1

  return { categoria, precioMin, precioMax, materiales, q, page }
}

export function filtrosToSearchParams(filtros: TiendaFiltros): URLSearchParams {
  const out = new URLSearchParams()
  if (filtros.categoria) out.set('categoria', filtros.categoria)
  if (filtros.precioMin != null) out.set('precio_min', String(filtros.precioMin))
  if (filtros.precioMax != null) out.set('precio_max', String(filtros.precioMax))
  for (const m of filtros.materiales) out.append('material', m)
  if (filtros.q.trim() !== '') out.set('q', filtros.q.trim())
  if (filtros.page > 1) out.set('page', String(filtros.page))
  return out
}

function normaliza(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export function aplicarFiltros(
  productos: readonly Producto[],
  filtros: TiendaFiltros,
): Producto[] {
  const qNorm = filtros.q.trim() === '' ? null : normaliza(filtros.q)
  const materialesSet = new Set<MaterialSlug>(filtros.materiales)

  return productos.filter((p) => {
    if (filtros.categoria && p.categoria !== filtros.categoria) return false
    if (filtros.precioMin != null && p.precio < filtros.precioMin) return false
    if (filtros.precioMax != null && p.precio > filtros.precioMax) return false
    if (materialesSet.size > 0) {
      let alguno = false
      for (const m of p.materiales) {
        if (materialesSet.has(m)) {
          alguno = true
          break
        }
      }
      if (!alguno) return false
    }
    if (qNorm) {
      if (!normaliza(p.nombre).includes(qNorm)) return false
    }
    return true
  })
}

export function paginar<T>(items: readonly T[], page: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * perPage
  const end = start + perPage
  return {
    items: items.slice(start, end),
    page: safePage,
    totalPages,
    total: items.length,
  }
}

export function precioMinMax(productos: readonly Producto[]): { min: number; max: number } {
  if (productos.length === 0) return { min: 0, max: 0 }
  let min = Number.POSITIVE_INFINITY
  let max = Number.NEGATIVE_INFINITY
  for (const p of productos) {
    if (p.precio < min) min = p.precio
    if (p.precio > max) max = p.precio
  }
  return { min, max }
}

const CURRENCY_FORMATTER = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
})

export function formatPrecio(value: number): string {
  return CURRENCY_FORMATTER.format(value)
}
