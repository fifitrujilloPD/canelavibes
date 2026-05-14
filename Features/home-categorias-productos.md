# Feature: Home — Categorías de productos

**Página:** Landing / **Home**  
**Orden en layout:** **3** — debajo del bloque **Frase** (`HomeFrase`), dentro del mismo `<main>` que Hero + Frase (`architecture/system-design.md`, línea visual boutique).

**Referencia visual (boceto / inspiración):** `docs/references/home-categorias-cards-ref.png` — tarjetas con imagen superior redondeada, **titular en serif editorial**, metadatos/CTA en sans; acento tipo **verde bosque** en pastilla y flecha del CTA (adaptar a **token** cuando exista en frontend; hasta entonces usar valor documentado en §4).

---

## 1. Objetivo

Dar **acceso rápido al catálogo** desde la home mediante **cinco tarjetas-enlace**: una **colección de temporada** que destaca visualmente y **cuatro categorías** con copy mínimo (**nombre + “Ver todos”**), manteniendo la misma idea gráfica que el resto de la home (mucho aire, serif en titulares, Geist en UI, bordes finos).

---

## 2. Contenido fijo (MVP — copy aprobado)

| Rol | Nombre visible en card | CTA (texto fijo) |
|-----|------------------------|------------------|
| **Destacada** | Colección de temporada | Ver todos |
| Categoría | Tops y sacos | Ver todos |
| Categoría | Vestidos | Ver todos |
| Categoría | Accesorios | Ver todos |
| Categoría | Vestidos de baño | Ver todos |

- **Sin** subtítulos largos, **sin** fechas, **sin** tags tipo “Wildlife” en MVP (la referencia solo inspira jerarquía tipográfica y pastilla opcional para la card destacada si marca lo pide).
- Cada card es un **único enlace** (toda la card o bloque imagen + título + CTA) hacia rutas acordadas (ver §6).

---

## 3. Línea gráfica (coherencia con lo ya implementado)

- **Fondos:** continuidad con home — `bg-white` / off-white del contenedor; mismo `max-w-[1920px]` y paddings horizontales que el wrapper de Frase (`px-8` o token equivalente al unificar).
- **Titular de cada card (nombre de categoría / “Colección de temporada”):** **serif display** — en código actual, misma familia que el hero display (**Fraunces** como stand-in de Editor’s Note hasta licencia), peso **semibold o bold**, color carbón **`#2b2c36`** (misma familia cromática que títulos hero).
- **CTA “Ver todos”:** **Geist**, tamaño cuerpo secundario, color **`#3b3c48`**; icono de flecha (↗) opcional en **acento** — ver §4.
- **Imagen:** `object-cover`, esquinas superiores alineadas al radio de la card; **card** con radio generoso (p. ej. `16px`–`24px` en línea con Frase `16px` o píldoras hero **80px** solo si se busca eco fuerte del carrusel — **decisión de implementación:** radio uniforme `16px`–`20px` en cards de categoría para no competir con el hero).
- **Card destacada (“Colección de temporada”):**
  - Debe **resaltar más** que las demás: en desktop, **mayor ancho** (p. ej. ocupa ~40–50% del ancho del bloque en layout de dos zonas) **o** `span` mayor en grid; tipografía puede ser **un escalón mayor** que las otras cards.
  - Opcional: pastilla pequeña “Temporada” / “Nuevo” con color de acento §4, esquina superior derecha de la imagen (como la referencia).
- **Hover / foco:** transición corta (150–250ms, `system-design` §7); foco visible en teclado; no depender solo del color para el estado activo.
- **Hover en imagen:** zoom suave de la foto dentro del recorte (`scale` ~1.06, ~280ms ease); contenedor con `overflow: hidden` para no desbordar. Con **`prefers-reduced-motion: reduce`**, sin zoom ni transición en la imagen.

---

## 4. Color de acento (CTA / pastilla)

La referencia usa **verde bosque** en pastilla y flecha. **Hasta definir token** en `architecture/system-design.md`, usar un valor provisional documentado aquí para implementación:

- **`--color-category-accent`:** `#2a4d3f` (ajustable por marca; contraste AA sobre blanco para texto blanco sobre pastilla).

Si producto prefiere continuar solo en escala de grises del system design, sustituir acento por **`#3b3c48`** y documentar el cambio en historial de este feature.

---

## 5. Layout (responsive)

- **Desktop (`lg+`):** dos zonas en fila: **izquierda** = card “Colección de temporada” (más ancha / más protagonista); **derecha** = **grid 2×2** con las cuatro categorías (cuatro cards de igual peso visual entre sí).
- **Tablet:** misma lógica si cabe; si no, destacada **ancho completo** arriba y grid 2×2 debajo.
- **Móvil:** orden vertical — **primero** la card Colección de temporada (ancho completo), **después** las cuatro categorías (1 columna o 2 columnas según ancho mínimo legible para título + CTA).

---

## 6. Datos y enlaces

- **MVP:** datos **estáticos** en el frontend (array o constante), mismas cinco entradas de la tabla §2; imágenes placeholder en `public/` o URLs temporales hasta art direction final.
- **Post-MVP:** consumir API Nest categorías (`slug`, `nombre`, `imagenUrl`, `orden`) según OpenAPI — sin bloquear el MVP visual.
- **Destinos de enlace (provisional):** `#` o `/tienda` + query `?categoria=` con slug normalizado (`tops-y-sacos`, `vestidos`, `accesorios`, `vestidos-de-bano`, `coleccion-temporada`) — **confirmar** con **`Spec/produtc.md` §14** (contrato canónico de slugs y query) y OpenAPI antes de producción.

---

## 7. Accesibilidad

- Cada card: un **heading** de nivel coherente (`h2` solo una vez para el bloque si hay título de sección; las cards pueden usar `h3` o estructura con `aria-labelledby` en el enlace).
- Contraste título sobre imagen: si hay foto oscura, **scrim** gradiente bajo el texto o título debajo de la imagen (como referencia).
- `prefers-reduced-motion`: respetar `system-design` en hovers.

---

## 8. Criterios de aceptación

- [x] La sección aparece en home **debajo de Frase**, mismo ancho útil que el resto del main.
- [x] **Cinco** cards: primera “Colección de temporada” visualmente **más destacada**; las otras cuatro con nombres exactos de §2.
- [x] Cada card muestra **solo** nombre + enlace/CTA **“Ver todos”** (sin fechas ni copy extra en MVP).
- [x] Tipografía: **serif** en nombres, **Geist** en “Ver todos”; colores alineados a §3–4 y `system-design.md`.
- [x] Layout responsive según §5; hovers y foco accesibles; **zoom en foto** al hover/foco con respeto a `prefers-reduced-motion`.
- [x] Referencia visual accesible en repo: `docs/references/home-categorias-cards-ref.png`.

---

## 9. Implementación (React)

- **`web/src/categorias/HomeCategoriasProductos.tsx`** — sección + layout destacada / grid.
- **`web/src/categorias/categoriasData.ts`** — lista estática y tipos.
- **`web/src/categorias/homeCategoriasProductos.css`** — zoom imagen hover/foco y `prefers-reduced-motion`.
- **`web/src/App.tsx`** — render debajo de `HomeFrase`.

---

## 10. Historial

| Fecha | Cambio |
|-------|--------|
| 2026-04-23 | Definición MVP: cinco cards, copy fijo, layout destacada + 2×2, referencia visual en `docs/references/`, acento y enlaces documentados. |
| 2026-04-23 | Implementación en `web/src/categorias/*`: datos estáticos, integración en `App.tsx`, hover zoom en imagen + `prefers-reduced-motion`. |
| 2026-05-12 | §6: confirmación de slugs enlazada a **`Spec/produtc.md` §14** (contrato tienda / filtros; eliminado `Spec/tienda_catalogo.md`). |
