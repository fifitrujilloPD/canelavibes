/**
 * Helpers ficha de producto (`Spec/produtc.md` §15, `Features/tienda-producto-detalle.md`).
 */
import { PRODUCTOS, RECOMENDADOS_IDS } from './productosData'
import type { Producto } from './types'

export const MAX_IMAGENES_FICHA = 4

export function getProductoBySlug(slug: string | undefined): Producto | undefined {
  if (!slug) return undefined
  return PRODUCTOS.find((p) => p.slug === slug)
}

/** Galería vitrina: máx. 4 URLs, orden estable, sin duplicados. */
export function imagenesGaleria(producto: Producto): readonly string[] {
  const raw = producto.imagenes?.length ? [...producto.imagenes] : [producto.imagenSrc]
  const seen = new Set<string>()
  const out: string[] = []
  for (const src of raw) {
    if (!seen.has(src)) {
      seen.add(src)
      out.push(src)
    }
  }
  return out.slice(0, MAX_IMAGENES_FICHA)
}

export function descripcionProducto(producto: Producto): string {
  if (producto.descripcion?.trim()) return producto.descripcion.trim()
  return `Pieza tejida a mano en crochet. ${producto.nombre} — elaboración artesanal Canela Vibes, con atención al detalle y materiales seleccionados.`
}

const LIMITE_RECO_FICHA = 8

/** Carril ficha: prioriza editorial `RECOMENDADOS_IDS`, excluye slug actual, rellena desde catálogo. */
export function productosRecomendadosExcluyendo(excludeSlug: string): Producto[] {
  const excl = new Set([excludeSlug])
  const out: Producto[] = []

  for (const id of RECOMENDADOS_IDS) {
    const p = PRODUCTOS.find((x) => x.id === id)
    if (p && !excl.has(p.slug)) {
      out.push(p)
      if (out.length >= LIMITE_RECO_FICHA) return out
    }
  }
  for (const p of PRODUCTOS) {
    if (excl.has(p.slug)) continue
    if (out.some((x) => x.slug === p.slug)) continue
    out.push(p)
    if (out.length >= LIMITE_RECO_FICHA) break
  }
  return out
}
