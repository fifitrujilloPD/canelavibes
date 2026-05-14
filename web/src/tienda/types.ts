/**
 * Tipos del catálogo (`Spec/produtc.md` §14).
 * Slugs de categoría se alinean con `web/src/categorias/categoriasData.ts`
 * (mismos identificadores que `?categoria=` desde la home).
 */

export type CategoriaSlug =
  | 'tops-y-sacos'
  | 'vestidos'
  | 'accesorios'
  | 'vestidos-de-bano'

export type MaterialSlug =
  | 'algodon'
  | 'lana-merino'
  | 'hilo-natural'
  | 'lino'
  | 'lurex-metalico'

export type Producto = {
  id: string
  slug: string
  nombre: string
  categoria: CategoriaSlug
  precio: number
  materiales: readonly MaterialSlug[]
  imagenSrc: string
  imagenAlt: string
}

export type Categoria = {
  slug: CategoriaSlug
  nombre: string
}

export type Material = {
  slug: MaterialSlug
  nombre: string
}

export type TiendaFiltros = {
  categoria: CategoriaSlug | null
  precioMin: number | null
  precioMax: number | null
  materiales: readonly MaterialSlug[]
  q: string
  page: number
}
