# Tarea: Vista de carrito (`/carrito`)

**Estado:** `done` (MVP frontend, 2026-05-14)

**Comportamiento del agente:** `agents/experto-desarrollo-fullstack.md` — implementar según `Features/carrito-vista.md`, `Spec/produtc.md` **§16** y `architecture/system-design.md`.

---

## 1. Objetivo de entrega

Sustituir el **stub** de **`/carrito`** por la vista real: **estado vacío** con CTA a **`/tienda`**, **listado de líneas** con cantidades y subtotales, bloque **cupón de descuento** (aplicar / quitar / errores), **subtotal**, **descuento** (si aplica), **total** y **CTA primario «Pagar»**, usando y extendiendo el estado global de carrito alineado a **§16**. Composición inspirada en **`docs/references/carrito-vista-ui-ref.png`** (mapeo a tokens: `Features/carrito-vista.md` §4).

---

## 2. Referencias

| # | Documento |
|---|-----------|
| 1 | [`Spec/produtc.md`](../Spec/produtc.md) **§16** — contrato vacío / con líneas, **cupón (§16.2.3)**, total, Pagar, reglas de negocio |
| 2 | [`Features/carrito-vista.md`](../Features/carrito-vista.md) — flujos, §4 mapeo referente, criterios de aceptación |
| 3 | [`Spec/produtc.md`](../Spec/produtc.md) **§15.2.4** — añadir al carrito (misma fuente de líneas) |
| 4 | [`architecture/system-design.md`](../architecture/system-design.md) — CTA primario, tipografía, inputs |
| 5 | [`Features/home-navbar.md`](../Features/home-navbar.md) — enlace carrito ya apunta a `/carrito` |
| 6 | [`docs/references/carrito-vista-ui-ref.png`](../docs/references/carrito-vista-ui-ref.png) — **solo** composición / jerarquía |

---

## 3. Checklist técnico / funcional

### 3.1 Estado global (`CarritoContext` o sucesor)

- [x] Exponer **subtotal ítems** (`Σ precio × cantidad`) memoizado.  
- [x] Estado **cupón:** código aplicado, `descuento` derivado y helpers **aplicarCupon** / **quitarCupon**; **total** = `max(0, subtotal − descuento)`.  
- [x] **MVP validación cupón:** lista blanca en cliente (`CANELA10` 10% y `BIENVENIDA50` $50 MXN; case-insensitive); fuente de verdad futura: API (**TODO OpenAPI**).  
- [x] **Actualizar cantidad** de una línea por `productoId`; decrementar a 0 **elimina** la línea.  
- [x] **Eliminar línea** por `productoId`.  
- [x] Al quedar **sin líneas**, **limpiar cupón** aplicado (effect en provider).  
- [x] Documentado contrato de `LineaCarrito` con `precio` como unitario congelado (§16.2.2).

### 3.2 Ruta y página

- [x] `MvpStubPage` reemplazado por `CarritoPage.tsx` en **`/carrito`** (`App.tsx`).  
- [x] **Vacío:** copy + CTA «Ir a comprar» con `Link` a **`/tienda`** dentro de tarjeta con dashed border y `role="status"`.  
- [x] **Con líneas:** layout **listado + columna resumen** (≥ 960px); en móvil apilado. Cada línea: miniatura ↔ ficha, nombre, categoría, precio unitario, **stepper** ± y subtotal + **Eliminar**.  
- [x] Bloque **Cupón:** `label` + `input` + botón **Aplicar**; feedback accesible (`role="alert"` en error, `role="status"` en éxito); **Quitar cupón** cuando hay uno activo.  
- [x] Resumen: **Subtotal**, **Descuento** (solo si cupón) y **Total a pagar** (`<dl>`).  
- [x] **Pagar (MVP):** opción **B** — botón **deshabilitado** + etiqueta «Pagar · Próximamente» y `aria-describedby` con nota explicativa; enlace secundario «Seguir comprando» a **`/tienda`**.

### 3.3 Calidad

- [x] Criterios **§5** del feature verificables manualmente (vacío, listado, cupón ok/err/quitar, eliminar última línea, total, CTA Pagar visible).  
- [x] `prefers-reduced-motion` deshabilita `transform` y `transition` en hovers del carrito.  
- [x] Sin regresión en **añadir al carrito** desde `ProductoCard` o ficha; navbar mantiene badge con `cantidadTotal`.  
- [x] `npm run build` ok (tsc + vite); sin lint errors en los archivos tocados.

### 3.4 Accesos al carrito

- [x] **Navbar** (icono + badge en todas las páginas) → `/carrito`.  
- [x] **Ficha de producto** muestra enlace secundario **«Ver carrito (N)»** junto al CTA cuando `cantidadTotal > 0`.  
- [x] Vacío → CTA a `/tienda`; columna resumen tras añadir → enlace **«Seguir comprando»** a `/tienda`.

### 3.5 Documentación

- [x] Feature `Features/carrito-vista.md` §3 punto 7 actualizado con la decisión MVP del CTA Pagar.  
- [x] `Spec/produtc.md` §16 ya incluye cupón; sin cambios en este merge.

---

## 4. Riesgos / bloqueos

- **Persistencia:** refrescar página pierde carrito si solo hay estado en memoria (**§16.3.4** aceptable MVP); valorar `localStorage` en iteración siguiente.  
- **Precio:** cambios en `productosData` no actualizan líneas antiguas — conocido (**TODO** §16.2.2).

---

## 5. Estado

| Campo | Valor |
|-------|--------|
| Estado actual | `done` (MVP frontend, 2026-05-14) |
| Bloqueos | Ninguno |

## 6. Archivos tocados

- `web/src/carrito/CarritoContext.tsx` — API extendida (`actualizarCantidad`, `eliminar`, cupón, subtotal, descuento, total) y auto-limpieza al vaciar.
- `web/src/carrito/carrito.css` — estilos de carrito apoyados en tokens `--t-*` / `--nav-*` ya en `:root`.
- `web/src/pages/CarritoPage.tsx` — vista real con migas, listado, columna resumen, cupón y CTA Pagar (opción B).
- `web/src/pages/ProductoDetallePage.tsx` — enlace secundario «Ver carrito (N)» junto al CTA cuando hay líneas.
- `web/src/tienda/tienda.css` — `producto-detalle__cta-row` ahora flex con `gap` y estilos de `__ver-carrito`.
- `web/src/App.tsx` — `/carrito` deja de usar `MvpStubPage` y monta `CarritoPage`.
- `Features/carrito-vista.md` — flujo §3 punto 7 alineado con decisión MVP del CTA Pagar.
