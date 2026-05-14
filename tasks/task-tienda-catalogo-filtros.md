# Tarea: Tienda — listado de catálogo con filtros

**Estado:** `done` (MVP frontend estático, 2026-05-12)

**Comportamiento del agente:** `agents/experto-diseno.md` + `agents/experto-desarrollo-fullstack.md` — UI y datos según `Features/tienda-catalogo-filtros.md`, `Spec/produtc.md` §14, `architecture/system-design.md`.

---

## 1. Objetivo de entrega

Implementar la página **`/tienda`** con: **cabecera de tienda** + **búsqueda** (`q` en URL cuando se sincronice), **panel de filtros** (categoría, precio, material), **rejilla paginada**, **paginación** que preserve query, y sección **“Recomendaciones para ti”** (carril horizontal), siguiendo el referente `docs/references/tienda-catalogo-ui-ref.png` **solo en layout y jerarquía**, con tokens y tipografías Canelavibes.

---

## 2. Referencias

| # | Documento |
|---|-----------|
| 1 | [`Spec/produtc.md`](../Spec/produtc.md) **§14** — URL, filtros, `q`, paginación, bloque recomendaciones (contrato) |
| 2 | [`Features/tienda-catalogo-filtros.md`](../Features/tienda-catalogo-filtros.md) — UI, layout, criterios |
| 3 | [`docs/references/tienda-catalogo-ui-ref.png`](../docs/references/tienda-catalogo-ui-ref.png) — referencia visual |
| 4 | [`architecture/system-design.md`](../architecture/system-design.md) — tipografía, color, cards, motion |
| 5 | [`Spec/api_spec.md`](../Spec/api_spec.md) — envelope y errores |
| 6 | [`Features/home-categorias-productos.md`](../Features/home-categorias-productos.md) — slugs `?categoria=` |

---

## 3. Checklist técnico / funcional

### 3.1 Shell y cabecera

- [x] Página `/tienda` montada en `App.tsx`; offset `padding-top: 80px` para navbar fija §12.  
- [x] **Hero de tienda:** gradiente editorial + titular **serif display** “Tienda” + lede Geist; contraste AA.  
- [x] **Barra búsqueda:** input + botón “Buscar”; al enviar persiste `q` en `searchParams`. MVP: búsqueda normalizada en cliente sobre el dataset estático (`TODO(api)` en `productosData.ts`).

### 3.2 Filtros y listado

- [x] Sidebar desktop (`>= 900px`) + drawer móvil (trigger “Filtros” con contador): **categoría** (chips incl. *Todas*), **precio_min / precio_max** (inputs), **material** (checkboxes, OR).  
- [x] Sincronización **bidireccional** URL ↔ estado en `categoria`, `precio_min`, `precio_max`, `material` (repetible), `q`, `page`. Sin filtros → URL limpia. Validación `precio_min <= precio_max` con caída segura.  
- [x] **Grid** 2 / 3 columnas según breakpoint; cards con imagen ratio 1:1 sobre `#fafafa`, badge categoría discreto, nombre Geist, precio Geist `Intl.NumberFormat('es-MX', MXN)`.  
- [x] **CTA:** card completa enlaza a `/producto/:slug` (stub `MvpStubPage`). Sin segunda CTA hasta tener flujo de carrito real.  
- [x] **Sin** reseñas/estrellas falsas.

### 3.3 Paginación y estados

- [x] Paginación inferior con elipsis, *Anterior / Siguiente*, query preservada (`PRODUCTOS_POR_PAGINA = 9`).  
- [x] Estado vacío con CTA *Ver todo el catálogo*; sin estado de carga/error porque los datos son estáticos (placeholder hasta API).

### 3.4 Recomendaciones

- [x] Sección **“Recomendaciones para ti”** bajo grid + paginación: `h2` Editor’s Note + carril scroll horizontal con `scroll-snap` y botones ←/→ accesibles (`aria-controls`).  
- [x] Datos: lista `RECOMENDADOS_IDS` en `productosData.ts` (MVP); reusa `ProductoCard`.

### 3.5 Backend (cuando toque)

- [ ] OpenAPI + DTOs con query §14; Prisma según §14.2.4. **Pendiente — fuera de alcance MVP frontend.**  
- [ ] **TODO negocio:** categoría única vs múltiple por producto.

---

## 4. Riesgos / bloqueos

- **Slugs** categoría: hoy alineados a `categoriasData.ts`; unificar con seed/API antes de producción.  
- **Moneda** fijada a MXN (`Intl.NumberFormat('es-MX')`); confirmar locale único en MVP.  
- **Búsqueda `q`:** filtra sobre dataset estático en cliente; al existir API debe pasarse al backend.  
- **Ficha de producto:** sustituir stub por implementación según **`Features/tienda-producto-detalle.md`** y **`tasks/task-tienda-producto-detalle.md`** (`Spec/produtc.md` §15).

---

## Archivos tocados / creados

- `web/src/pages/TiendaPage.tsx` (nuevo)
- `web/src/tienda/TiendaHero.tsx`, `TiendaFilters.tsx`, `TiendaPaginacion.tsx`, `TiendaRecomendaciones.tsx`, `ProductoCard.tsx` (nuevos)
- `web/src/tienda/productosData.ts`, `catalogoUtils.ts`, `types.ts`, `tienda.css` (nuevos)
- `web/src/App.tsx` (ruta `/tienda` y stub `/producto/:slug`)
- `web/src/categorias/HomeCategoriasProductos.tsx` (`<a>` → `<Link>` para SPA)

---

## 5. Frase de activación (para pegar en chat)

> Actúa según `agents/experto-desarrollo-fullstack.md` y `Features/tienda-catalogo-filtros.md`. Implementa `/tienda` con cabecera, búsqueda, filtros, grid, paginación y carril “Recomendaciones para ti”, usando `docs/references/tienda-catalogo-ui-ref.png` solo como guía de layout y `architecture/system-design.md` para tokens y tipografías. Contrato URL y filtros: `Spec/produtc.md` §14. No cambies rutas de navbar sin actualizar `Spec/produtc.md` §12.
