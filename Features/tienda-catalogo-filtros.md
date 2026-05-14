# Feature: Tienda — catálogo con filtros

**Página:** **Tienda / Productos** (`/tienda`).  
**Contrato de datos y URL:** `Spec/produtc.md` **§14** (incluye `categoria`, `precio_min` / `precio_max`, `material`, `q` opcional, paginación). Enlace desde cada tarjeta a la ficha: **`/producto/<slug>`** — contrato **`Spec/produtc.md` §15** y UI **`Features/tienda-producto-detalle.md`**. Las acciones **Añadir al carrito** en tarjeta alimentan el mismo estado que la vista **`/carrito`** (**`Spec/produtc.md` §16**, **`Features/carrito-vista.md`**).  
**Contexto producto:** `Spec/produtc.md` §3.1, §6.1, §7.  
**System design (obligatorio):** `architecture/system-design.md` — tipografía, color, forma de cards, motion y alineación de **catálogo** (rejilla estable, sin asimetría tipo collage en el grid principal).

**Referencia visual (layout / jerarquía, no marca ajena):** `docs/references/tienda-catalogo-ui-ref.png` — inspiración en **cabecera editorial + barra de búsqueda**, **sidebar de filtros**, **rejilla de tarjetas**, **paginación** y **carril horizontal de recomendaciones**. La implementación usa **copy, tipografías y tokens Canelavibes** (Editor’s Note + Geist, paleta §3 del system design); no reproducir textos ni identidad del mock de terceros.

---

## 1. Objetivo

Permitir al usuario **explorar el catálogo** en `/tienda` con **cabecera de tienda**, **búsqueda** (sincronizada con `q` en URL cuando aplique), **panel de filtros** (categoría, rango de precio, material), **rejilla de productos** coherente con la marca, **paginación** y un bloque **“Recomendaciones para ti”** en carril horizontal, con trazabilidad URL en los filtros del listado principal según §14.

---

## 2. Alcance / fuera de alcance

| En alcance (MVP del feature) | Fuera de alcance (salvo nuevo spec) |
|------------------------------|--------------------------------------|
| Cabecera de tienda (hero de sección) + titular display + franja con **búsqueda** (input + CTA); `q` en query al buscar cuando se implemente sync URL (§14) | Pasarela de pago en listado |
| Sidebar (desktop) / drawer filtros (móvil): categoría, precio min/max, material | Filtros talla/color, ordenación multi-criterio, comparador |
| Rejilla responsive de tarjetas (imagen, nombre, precio, CTA a ficha y/o carrito según RF-03) | Checkout completo desde tarjeta sin ficha |
| Bloque **Recomendaciones para ti** (carril horizontal, mismas tarjetas resumidas) | Motor de recomendación ML; personalización por usuario logueado |
| Paginación con filtros persistentes | Cuenta de usuario, wishlist |
| Sincronización filtros + `q` ↔ URL según `Spec/produtc.md` §14 | Datos inventados (p. ej. reseñas “1.2k”) sin API |
| Estados: carga, vacío, error | Backoffice de catálogo |

**Valoraciones / estrellas (referencia mock):** **solo** si existen datos reales en API; si no hay modelo de reseña, **omitir** la fila de rating (no placeholders numéricos falsos).

---

## 3. Mapeo referente → Canelavibes (`architecture/system-design.md`)

| Zona del referente | Regla Canelavibes |
|--------------------|-------------------|
| **Hero “Shop”** | Titular de sección en **Editor’s Note** (display), copy en **español** (p. ej. *Tienda* o *Productos* — cerrar con marca). Texto sobre imagen o gradiente editorial: contraste **WCAG AA** (overlay oscuro suave o texto carbón sobre banda clara, no ambiguo). |
| **Franja + búsqueda** | **Geist** en input, placeholder claro; botón primario: pill o radio alto, relleno carbón / token primario (`--nav-ink` u omólogo `--color-primary` §6 system design). Transición hover **150–250ms**. |
| **Sidebar categorías** | **Geist** en ítems; ítem activo con **fondo suave** (`--nav-surface` / off-white) y **borde fino** `1px` `--nav-line`; opción “Todas” con **conteo** opcional de resultados si API lo expone (§14.2.3). Iconos de categoría **opcionales** y discretos (no estilo marketplace ruidoso). |
| **Acordeones / secciones** (precio, material) | Misma línea que sidebar: labels Geist, `aria-expanded`; grupos de checkboxes para material (OR lógico). |
| **Grid de tarjetas** | **Catálogo = rejilla estable** (system design §4: sin rotaciones ni collage en el grid). **3 columnas** `lg+`, **2** `md`, **1** `sm` (valores orientativos; ajustar por breakpoint del proyecto). Mucho **espacio negativo** entre cards. |
| **Imagen de producto** | Contenedor con ratio consistente (p. ej. **1:1** o **4:5**), `object-cover`, fondo **gris muy claro** editorial (`#fafafa` / alineado a marco hero §13). **Badge** de categoría: **pill** pequeña, Geist caption, borde fino o fondo `--nav-surface`. |
| **Título de producto** | **Editor’s Note** una línea en desktop si cabe; si densidad alta, **Geist semibold** (system design §6 cards). |
| **Precio** | Siempre **Geist** (alineación numérica), peso medium/semibold. |
| **CTAs en card** | Secundario: outline `1px` `--nav-line`, Geist. Primario: relleno oscuro, texto claro (§6 botones). Acciones mínimas: **Ver detalle** (enlace a ficha) y, si el flujo lo permite en MVP, **Añadir al carrito** según RF-03; si solo una CTA en MVP, priorizar **Ver detalle**. |
| **Paginación** | Geist; página actual con superficie suave; enlaces **Anterior / Siguiente** + números; conservar query de filtros y `q`. |
| **“Recomendaciones para ti”** | `h2` en **Editor’s Note** (titular: *Recomendaciones para ti* u omólogo aprobado por marca). Carril **scroll horizontal** nativo con `scroll-snap` **o** flechas que mueven el scroll (`aria-label` en controles); **mismas** tarjetas resumidas que el grid (sin duplicar componentes innecesariamente). **Debajo** del bloque principal (grid + paginación), salvo decisión explícita contraria documentada aquí. |
| **Motion** | Hover cards: transición corta §7 system design; **`prefers-reduced-motion`** reduce o elimina animaciones no esenciales en carril. |

---

## 4. Layout y estructura de página

1. **Cabecera de tienda** — ancho completo del `main`: imagen lifestyle / textura marca (asset en `public/` o placeholder) + overlay con **titular** + **subtítulo** breve opcional (Geist).  
2. **Franja de búsqueda** — anclada bajo el hero (como referente): campo + botón “Buscar”; al enviar, actualizar listado y **`q`** en URL (§14).  
3. **Cuerpo en dos columnas (`lg+`):**  
   - **Izquierda (~20–28% ancho):** filtros (categoría con “Todas”, precio, material).  
   - **Derecha (~72–80%):** contador de resultados (`aria-live`), grid, paginación.  
4. **`md` / móvil:** filtros tras botón **“Filtros”** (drawer o sheet) + badge con número de filtros activos.  
5. **Recomendaciones** — sección full width debajo del cuerpo anterior.

---

## 5. Flujos principales

1. Usuario entra a `/tienda` → ve cabecera, búsqueda, filtros y grid (paginado).  
2. Usuario aplica filtros / categoría / precio / material → URL y listado se alinean (§14).  
3. Usuario escribe en búsqueda y confirma → `q` en URL (si implementado) y resultados filtrados.  
4. Usuario navega paginación → conserva filtros y `q`.  
5. Usuario hace scroll al carril **Recomendaciones para ti** → ve productos destacados; clic lleva a ficha.  
6. Usuario limpia filtros / búsqueda → estado inicial documentado en §14.

---

## 6. Bloque “Recomendaciones para ti”

- **Objetivo:** descubrimiento editorial / curado; no sustituye el listado filtrado.  
- **Datos (MVP aceptable):** subconjunto **estático** en frontend (array de `slug` o ids), o primeros *N* productos del mismo mock que el grid, o endpoint futuro `GET .../recommendations` — documentar en tarea qué opción se implementa.  
- **Cantidad visible:** 4–8 ítems en viewport desktop; más con scroll horizontal.  
- **A11y:** región con `aria-label` descriptivo; flechas con `aria-controls` apuntando al contenedor scrollable si se usan botones.

---

## 7. Criterios de aceptación

- [x] `/tienda` incluye **cabecera de tienda** + **barra de búsqueda** acorde a §3–§4 y system design.  
- [x] **Layout** sidebar + grid en desktop; filtros accesibles en móvil (drawer).  
- [x] Listado **paginado** con imagen, nombre, precio; enlaces a **ficha** (`/producto/:slug`) con stub MVP.  
- [x] Filtros **categoría**, **precio_min / precio_max**, **material** con semántica §14.  
- [x] **`q`** sincronizado con URL al enviar la búsqueda.  
- [x] Sección **Recomendaciones para ti** con carril horizontal y tarjetas alineadas al grid.  
- [x] **Sin** ratings inventados; tokens y tipografías alineados a `architecture/system-design.md`.  
- [x] `prefers-reduced-motion` respetado en hovers, drawer y carril.  
- [x] Referencia `docs/references/tienda-catalogo-ui-ref.png` usada para jerarquía (no paridad de marca ajena).

---

## 8. Dependencias de datos / API

- Listado: `Spec/produtc.md` §14.2.3 + OpenAPI (`categoria`, `precio_min`, `precio_max`, `material`, `q`, `page`, `limit`).  
- Recomendaciones: MVP estático o ampliación de respuesta del listado — **TODO** en OpenAPI si se expone recurso dedicado.  
- Hasta existir API: mock acordado a nombres de parámetros §14.

---

## 9. Referencias de implementación

- `docs/references/tienda-catalogo-ui-ref.png` — composición y jerarquía.  
- `web/src/pages/TiendaPage.tsx` — orquestador de la ruta `/tienda`.  
- `web/src/tienda/TiendaHero.tsx` — cabecera + barra de búsqueda.  
- `web/src/tienda/TiendaFilters.tsx` — sidebar / drawer con categoría, precio y material.  
- `web/src/tienda/ProductoCard.tsx` — tarjeta de producto reutilizada en grid y carril.  
- `web/src/tienda/TiendaPaginacion.tsx` — paginación con elipsis.  
- `web/src/tienda/TiendaRecomendaciones.tsx` — carril *Recomendaciones para ti*.  
- `web/src/tienda/catalogoUtils.ts` — parseo URL ↔ filtros, validación, paginación, `formatPrecio`.  
- `web/src/tienda/productosData.ts` — datos estáticos MVP (productos, categorías, materiales, recomendados).  
- `web/src/tienda/tienda.css` — estilos alineados a tokens `--nav-*` del system design.  
- `web/src/App.tsx` — ruta `/tienda` y stub `/producto/:slug` (RF-03).  
- `web/src/categorias/HomeCategoriasProductos.tsx` — `Link` SPA para preservar query al entrar a `/tienda`.  
- `Spec/produtc.md` §12 (navbar fija: offset superior reservado en `.tienda-page`).

---

## 10. Historial

| Fecha | Nota |
|-------|------|
| 2026-05-12 | Creación; contrato en `Spec/produtc.md` §14. |
| 2026-05-12 | Referente UI, cabecera + búsqueda, mapeo a system design, carril **Recomendaciones para ti**, `q` en spec §14.2.1; PNG en `docs/references/tienda-catalogo-ui-ref.png`. |
| 2026-05-12 | Implementación MVP frontend (`web/src/tienda/*`, `TiendaPage`, ruta `/tienda` + stub `/producto/:slug`); cards de home pasan a `Link` SPA con `?categoria=…`; criterios marcados; tarea `done`. |
