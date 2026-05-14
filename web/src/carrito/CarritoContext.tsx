import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Producto } from '../tienda/types'

/**
 * Línea de carrito (`Spec/produtc.md` §6.1 / §16).
 *
 * `precio` es el **precio unitario congelado** en el momento de añadir el ítem
 * (§16.2.2): cambios posteriores en `productosData` no reescriben líneas vivas
 * salvo decisión de negocio explícita.
 */
export type LineaCarrito = {
  productoId: string
  slug: string
  nombre: string
  precio: number
  cantidad: number
  imagenSrc: string
  imagenAlt: string
  categoria: Producto['categoria']
}

/**
 * Definición interna de cupones MVP (`Spec/produtc.md` §16.2.3 / §16.3).
 *
 * En producción la validación es del servidor (TODO OpenAPI); aquí mantenemos
 * una **lista blanca** mínima para demo. Los cálculos viven en el contexto:
 * porcentaje recalcula sobre subtotal vigente; monto se acota a `subtotal`.
 */
type CuponDef =
  | { tipo: 'porcentaje'; valor: number; etiqueta: string }
  | { tipo: 'monto'; valor: number; etiqueta: string }

const CUPONES_MVP: Record<string, CuponDef> = {
  CANELA10: { tipo: 'porcentaje', valor: 0.1, etiqueta: '10% de descuento' },
  BIENVENIDA50: { tipo: 'monto', valor: 50, etiqueta: '$50 MXN de descuento' },
}

export type CuponAplicado = {
  codigo: string
  etiqueta: string
}

export type AplicarCuponResult =
  | { ok: true; etiqueta: string }
  | { ok: false; error: string }

type CarritoContextValue = {
  lineas: readonly LineaCarrito[]
  cantidadTotal: number
  subtotalItems: number
  descuento: number
  total: number
  cuponAplicado: CuponAplicado | null
  agregar: (producto: Producto) => void
  actualizarCantidad: (productoId: string, cantidad: number) => void
  eliminar: (productoId: string) => void
  aplicarCupon: (codigo: string) => AplicarCuponResult
  quitarCupon: () => void
}

const CarritoContext = createContext<CarritoContextValue | null>(null)

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [lineas, setLineas] = useState<LineaCarrito[]>([])
  const [cuponCodigo, setCuponCodigo] = useState<string | null>(null)

  const agregar = useCallback((producto: Producto) => {
    setLineas((prev) => {
      const i = prev.findIndex((l) => l.productoId === producto.id)
      if (i >= 0) {
        const next = [...prev]
        next[i] = { ...next[i], cantidad: next[i].cantidad + 1 }
        return next
      }
      return [
        ...prev,
        {
          productoId: producto.id,
          slug: producto.slug,
          nombre: producto.nombre,
          precio: producto.precio,
          cantidad: 1,
          imagenSrc: producto.imagenSrc,
          imagenAlt: producto.imagenAlt,
          categoria: producto.categoria,
        },
      ]
    })
  }, [])

  const actualizarCantidad = useCallback((productoId: string, cantidad: number) => {
    setLineas((prev) => {
      const i = prev.findIndex((l) => l.productoId === productoId)
      if (i < 0) return prev
      if (cantidad <= 0) {
        const next = [...prev]
        next.splice(i, 1)
        return next
      }
      const next = [...prev]
      next[i] = { ...next[i], cantidad }
      return next
    })
  }, [])

  const eliminar = useCallback((productoId: string) => {
    setLineas((prev) => prev.filter((l) => l.productoId !== productoId))
  }, [])

  const aplicarCupon = useCallback(
    (codigo: string): AplicarCuponResult => {
      const normalizado = codigo.trim().toUpperCase()
      if (!normalizado) {
        return { ok: false, error: 'Ingresa un código de cupón.' }
      }
      const def = CUPONES_MVP[normalizado]
      if (!def) {
        return { ok: false, error: 'El código no es válido o ya expiró.' }
      }
      setCuponCodigo(normalizado)
      return { ok: true, etiqueta: def.etiqueta }
    },
    [],
  )

  const quitarCupon = useCallback(() => {
    setCuponCodigo(null)
  }, [])

  useEffect(() => {
    if (lineas.length === 0 && cuponCodigo !== null) {
      setCuponCodigo(null)
    }
  }, [lineas.length, cuponCodigo])

  const cantidadTotal = useMemo(
    () => lineas.reduce((acc, l) => acc + l.cantidad, 0),
    [lineas],
  )

  const subtotalItems = useMemo(
    () => lineas.reduce((acc, l) => acc + l.precio * l.cantidad, 0),
    [lineas],
  )

  const cuponAplicado = useMemo<CuponAplicado | null>(() => {
    if (!cuponCodigo) return null
    const def = CUPONES_MVP[cuponCodigo]
    if (!def) return null
    return { codigo: cuponCodigo, etiqueta: def.etiqueta }
  }, [cuponCodigo])

  const descuento = useMemo(() => {
    if (!cuponCodigo) return 0
    const def = CUPONES_MVP[cuponCodigo]
    if (!def) return 0
    const bruto = def.tipo === 'porcentaje' ? subtotalItems * def.valor : def.valor
    return Math.min(Math.max(0, Math.round(bruto)), subtotalItems)
  }, [cuponCodigo, subtotalItems])

  const total = Math.max(0, subtotalItems - descuento)

  const value = useMemo(
    () => ({
      lineas,
      cantidadTotal,
      subtotalItems,
      descuento,
      total,
      cuponAplicado,
      agregar,
      actualizarCantidad,
      eliminar,
      aplicarCupon,
      quitarCupon,
    }),
    [
      lineas,
      cantidadTotal,
      subtotalItems,
      descuento,
      total,
      cuponAplicado,
      agregar,
      actualizarCantidad,
      eliminar,
      aplicarCupon,
      quitarCupon,
    ],
  )

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>
}

export function useCarrito(): CarritoContextValue {
  const ctx = useContext(CarritoContext)
  if (!ctx) {
    throw new Error('useCarrito debe usarse dentro de CarritoProvider')
  }
  return ctx
}
