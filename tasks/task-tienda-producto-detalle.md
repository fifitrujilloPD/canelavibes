# Tarea: Tienda — ficha de detalle de producto (`/producto/:slug`)

**Estado:** `done` (MVP frontend, 2026-05-14)

**Comportamiento del agente:** `agents/experto-desarrollo-fullstack.md` — implementar según `Features/tienda-producto-detalle.md`, `Spec/produtc.md` **§15** y `architecture/system-design.md`.

---

## 1. Objetivo de entrega

Sustituir el **stub** de ficha por una página real en **`/producto/:slug`** con: **migas de pan**, **galería (máx. 4 imágenes)**, **panel de características** y precio, **Añadir al carrito** enlazado al contexto de carrito existente, y sección final **«Recomendados para ti»** (otros productos, sin el actual), con datos **estáticos MVP** o API cuando exista.

---

## 2. Referencias

| # | Documento |
|---|-----------|
| 1 | [`Spec/produtc.md`](../Spec/produtc.md) **§15** — contrato de ficha, migas, galería, características, carrito, recomendados |
| 2 | [`Features/tienda-producto-detalle.md`](../Features/tienda-producto-detalle.md) — UI, flujos, criterios de aceptación |
| 3 | [`Features/tienda-catalogo-filtros.md`](../Features/tienda-catalogo-filtros.md) — tarjeta de producto y carril de recomendaciones (reutilización) |
| 4 | [`Spec/produtc.md`](../Spec/produtc.md) **§14** — slugs y coherencia con listado |
| 5 | [`architecture/system-design.md`](../architecture/system-design.md) — tokens, tipografía, botones |
| 6 | [`docs/references/tienda-producto-detalle-ui-ref.png`](../docs/references/tienda-producto-detalle-ui-ref.png) — **solo** composición y jerarquía; mapeo en feature §4 |

---

## 3. Checklist técnico / funcional

### 3.1 Rutas y datos

- [x] Resolver `slug` desde la URL (`useParams` o equivalente) y cargar producto desde `productosData` (MVP) o `GET /productos/:slug` (**TODO** OpenAPI).  
- [x] Si slug desconocido: UI acordada (404 ligera o mensaje + enlace a `/tienda`).  
- [x] Limitar imágenes mostradas a **4** con `.slice(0, 4)` o contrato equivalente; orden estable.

### 3.2 UI

- [x] Layout **dos columnas** desktop / apilado móvil alineado a `docs/references/tienda-producto-detalle-ui-ref.png` y **§4** del feature (sin header de marketplace del mock).  
- [x] **Migas:** `nav` accesible; enlaces a `/` y `/tienda`; último segmento texto del nombre del producto.  
- [x] **Galería:** imagen principal + navegación secundaria (thumbnails o indicadores) si hay >1 imagen.  
- [x] **Características:** nombre, precio (`Intl` coherente con tienda), descripción, materiales, cuidados, tallas solo si hay datos.  
- [x] **Disponibilidad:** texto Disponible / No disponible; `disponible: false` en datos deshabilita CTA (**TODO** mapeo API).  
- [x] **CTA** «Añadir al carrito» conectado a `CarritoContext`; cantidad 1 por defecto; estado deshabilitado si no aplica.

### 3.3 Recomendados

- [x] Sección al **pie**, título «Recomendados para ti», carril reutilizando `ProductoCard` vía `TiendaRecomendaciones` con `excludeSlug`.  
- [x] Excluir `slug` actual de la lista; fuente: `productosRecomendadosExcluyendo` en `productoDetalleUtils.ts`.

### 3.4 Calidad

- [x] Criterios §6 del feature verificables manualmente.  
- [x] `document.title` con nombre del producto (o no encontrado).

### 3.5 Post-MVP

- [ ] Documentar en OpenAPI respuesta detalle + imágenes ordenadas.  
- [ ] Sincronizar con Prisma / seed si se añaden campos de cuidados o más de 4 imágenes almacenadas.

---

## 4. Riesgos / bloqueos

- **Paridad de datos** entre listado y ficha: un solo origen de verdad (`productosData` hasta API).  
- **Carrito:** ids de línea (slug + variante futura); documentar shape en código al implementar.  
- **Recomendados duplicados** con la tienda: evitar dos implementaciones divergentes del mismo carril.

---

## Archivos tocados / creados

- `web/src/pages/ProductoDetallePage.tsx` (nuevo)  
- `web/src/tienda/productoDetalleUtils.ts` (nuevo)  
- `web/src/tienda/types.ts` — campos opcionales ficha  
- `web/src/tienda/productosData.ts` — galerías ejemplo, SKU, cuidados, tallas, `disponible: false` en un ítem  
- `web/src/tienda/TiendaRecomendaciones.tsx` — props `excludeSlug`, `titulo`  
- `web/src/tienda/tienda.css` — bloque `.producto-detalle-*`  
- `web/src/App.tsx` — ruta a `ProductoDetallePage`

---

## 5. Frase de activación (para pegar en chat)

> Actúa según `agents/experto-desarrollo-fullstack.md` y `Features/tienda-producto-detalle.md`. Implementa la ficha en `/producto/:slug` con migas, galería máx. 4 fotos, características, añadir al carrito y bloque «Recomendados para ti» al pie. Contrato: `Spec/produtc.md` §15. Composición: `docs/references/tienda-producto-detalle-ui-ref.png` mapeada al **§4** del feature y a `architecture/system-design.md`. Reutiliza tarjetas y patrones de `Features/tienda-catalogo-filtros.md`.
