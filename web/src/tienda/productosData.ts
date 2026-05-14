/**
 * Catálogo MVP — datos estáticos.
 *
 * - Slugs de `categoria` deben coincidir con `web/src/categorias/categoriasData.ts`
 *   y con `Spec/produtc.md` §14 (cuando exista API/seed).
 * - Imágenes provisionales reutilizadas de `/hero-carousel/` hasta art direction
 *   final del catálogo (alineado al patrón usado por `HomeCategoriasProductos`).
 * - Precios en MXN; locale de formato en `formatPrecio` (`tienda.utils.ts`).
 *
 * TODO(api): sustituir por respuesta de OpenAPI cuando exista el recurso
 * `/api/v1/productos` con filtros (`Spec/produtc.md` §14).
 */
import type { Categoria, Material, Producto } from './types'

export const CATEGORIAS: readonly Categoria[] = [
  { slug: 'tops-y-sacos', nombre: 'Tops y sacos' },
  { slug: 'vestidos', nombre: 'Vestidos' },
  { slug: 'accesorios', nombre: 'Accesorios' },
  { slug: 'vestidos-de-bano', nombre: 'Vestidos de baño' },
]

export const MATERIALES: readonly Material[] = [
  { slug: 'algodon', nombre: 'Algodón' },
  { slug: 'lana-merino', nombre: 'Lana merino' },
  { slug: 'hilo-natural', nombre: 'Hilo natural' },
  { slug: 'lino', nombre: 'Lino' },
  { slug: 'lurex-metalico', nombre: 'Lurex metálico' },
]

const IMG_TEJIDO = '/hero-carousel/slide-02-textura-tejido-rayas.png'
const IMG_RETRATO = '/hero-carousel/slide-05-modelo-retrato.png'
const IMG_HILOS = '/hero-carousel/slide-04-textura-hilos.png'
const IMG_BUFANDA = '/hero-carousel/slide-06-textura-bufanda-ochre.png'
const IMG_EXTERIOR = '/hero-carousel/slide-07-modelo-exterior.png'
const IMG_GRUPO = '/hero-carousel/slide-09-modelo-grupo-parque.png'
const IMG_DETALLE = '/hero-carousel/slide-03-modelo-detalle-amarillo.png'

export const PRODUCTOS: readonly Producto[] = [
  {
    id: 'p-001',
    slug: 'top-cropped-cala',
    nombre: 'Top cropped Cala',
    categoria: 'tops-y-sacos',
    precio: 590,
    materiales: ['algodon', 'hilo-natural'],
    imagenSrc: IMG_TEJIDO,
    imagenAlt: 'Top cropped Cala en tejido de crochet con rayas',
    sku: 'CV-TOP-CALA-001',
    descripcion:
      'Top corto con calce cómodo y acabado manual. Ideal para días cálidos; combina textura de punto con silueta limpia.',
    imagenes: [IMG_TEJIDO, IMG_HILOS, IMG_RETRATO, IMG_DETALLE],
  },
  {
    id: 'p-002',
    slug: 'saco-abierto-luna',
    nombre: 'Saco abierto Luna',
    categoria: 'tops-y-sacos',
    precio: 1290,
    materiales: ['lana-merino'],
    imagenSrc: IMG_BUFANDA,
    imagenAlt: 'Saco abierto Luna en lana merino color ochre',
    imagenes: [IMG_BUFANDA, IMG_HILOS, IMG_EXTERIOR],
  },
  {
    id: 'p-003',
    slug: 'cardigan-claro-marea',
    nombre: 'Cárdigan Marea',
    categoria: 'tops-y-sacos',
    precio: 1490,
    materiales: ['algodon', 'lana-merino'],
    imagenSrc: IMG_HILOS,
    imagenAlt: '',
  },
  {
    id: 'p-004',
    slug: 'top-halter-sol',
    nombre: 'Top halter Sol',
    categoria: 'tops-y-sacos',
    precio: 690,
    materiales: ['algodon'],
    imagenSrc: IMG_DETALLE,
    imagenAlt: '',
  },
  {
    id: 'p-005',
    slug: 'vestido-largo-ribera',
    nombre: 'Vestido largo Ribera',
    categoria: 'vestidos',
    precio: 1890,
    materiales: ['lino', 'algodon'],
    imagenSrc: IMG_RETRATO,
    imagenAlt: 'Vestido largo Ribera en encuadre retrato',
    descripcion:
      'Vestido largo con caída suave, mezcla de lino y algodón para un tacto fresco. Silueta alargada pensada para eventos informales y atardeceres al aire libre.',
    imagenes: [IMG_RETRATO, IMG_EXTERIOR, IMG_GRUPO, IMG_DETALLE],
    cuidados: 'Lavar a mano en agua fría. Secar en plano, no retorcer. Planchar con paño protector a temperatura media.',
  },
  {
    id: 'p-006',
    slug: 'vestido-midi-amalfi',
    nombre: 'Vestido midi Amalfi',
    categoria: 'vestidos',
    precio: 1490,
    materiales: ['algodon', 'hilo-natural'],
    imagenSrc: IMG_EXTERIOR,
    imagenAlt: '',
  },
  {
    id: 'p-007',
    slug: 'vestido-mini-flor',
    nombre: 'Vestido mini Flor',
    categoria: 'vestidos',
    precio: 1190,
    materiales: ['algodon'],
    imagenSrc: IMG_GRUPO,
    imagenAlt: '',
  },
  {
    id: 'p-008',
    slug: 'vestido-fiesta-lurex',
    nombre: 'Vestido fiesta Lurex',
    categoria: 'vestidos',
    precio: 2390,
    materiales: ['lurex-metalico', 'lino'],
    imagenSrc: IMG_DETALLE,
    imagenAlt: '',
  },
  {
    id: 'p-009',
    slug: 'bolso-mediano-canasta',
    nombre: 'Bolso mediano Canasta',
    categoria: 'accesorios',
    precio: 690,
    materiales: ['hilo-natural'],
    imagenSrc: IMG_HILOS,
    imagenAlt: '',
  },
  {
    id: 'p-010',
    slug: 'bufanda-ochre',
    nombre: 'Bufanda Ochre',
    categoria: 'accesorios',
    precio: 490,
    materiales: ['lana-merino'],
    imagenSrc: IMG_BUFANDA,
    imagenAlt: 'Bufanda Ochre en punto bobo lana merino',
    tallas: ['Única'],
  },
  {
    id: 'p-011',
    slug: 'sombrero-verano',
    nombre: 'Sombrero verano',
    categoria: 'accesorios',
    precio: 390,
    materiales: ['hilo-natural', 'algodon'],
    imagenSrc: IMG_TEJIDO,
    imagenAlt: '',
  },
  {
    id: 'p-012',
    slug: 'pañuelo-lurex',
    nombre: 'Pañuelo Lurex',
    categoria: 'accesorios',
    precio: 290,
    materiales: ['lurex-metalico'],
    imagenSrc: IMG_DETALLE,
    imagenAlt: 'Pañuelo Lurex con brillo metálico',
    disponible: false,
  },
  {
    id: 'p-013',
    slug: 'traje-bano-coral',
    nombre: 'Traje de baño Coral',
    categoria: 'vestidos-de-bano',
    precio: 990,
    materiales: ['algodon'],
    imagenSrc: IMG_GRUPO,
    imagenAlt: '',
  },
  {
    id: 'p-014',
    slug: 'traje-bano-arena',
    nombre: 'Traje de baño Arena',
    categoria: 'vestidos-de-bano',
    precio: 1090,
    materiales: ['algodon', 'lino'],
    imagenSrc: IMG_EXTERIOR,
    imagenAlt: '',
  },
  {
    id: 'p-015',
    slug: 'salida-playa-laguna',
    nombre: 'Salida de playa Laguna',
    categoria: 'vestidos-de-bano',
    precio: 1290,
    materiales: ['algodon', 'hilo-natural'],
    imagenSrc: IMG_RETRATO,
    imagenAlt: '',
  },
  {
    id: 'p-016',
    slug: 'bikini-canela',
    nombre: 'Bikini Canela',
    categoria: 'vestidos-de-bano',
    precio: 890,
    materiales: ['algodon'],
    imagenSrc: IMG_DETALLE,
    imagenAlt: '',
  },
  {
    id: 'p-017',
    slug: 'top-manga-larga-niebla',
    nombre: 'Top manga larga Niebla',
    categoria: 'tops-y-sacos',
    precio: 890,
    materiales: ['lana-merino', 'algodon'],
    imagenSrc: IMG_EXTERIOR,
    imagenAlt: '',
  },
  {
    id: 'p-018',
    slug: 'vestido-corto-cielo',
    nombre: 'Vestido corto Cielo',
    categoria: 'vestidos',
    precio: 1390,
    materiales: ['algodon'],
    imagenSrc: IMG_HILOS,
    imagenAlt: '',
  },
]

/**
 * Ids destacados editorialmente para "Recomendaciones para ti".
 * MVP estático; reemplazar por endpoint dedicado o atributo `destacado`
 * cuando exista API (`Spec/produtc.md` §14.2.2).
 */
export const RECOMENDADOS_IDS: readonly string[] = [
  'p-005',
  'p-002',
  'p-010',
  'p-013',
  'p-008',
  'p-009',
  'p-017',
  'p-007',
]
