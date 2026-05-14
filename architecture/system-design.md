# System design — Canelavibes

Documento de reglas visuales y de UI para el e-commerce. Complementa `architecture/architecture.md` (stack técnico). El tono general es **moderno**, **fashionista** y **un poco retro**, alineado al mood board de marca (referencia visual: serif editorial + script en “vibes”, mucho aire, cápsulas y collage dinámico).

---

## 1. Tipografía

| Uso | Familia | Notas |
|-----|---------|--------|
| **Títulos y display** (hero, secciones, titulares de producto destacados) | **Editor’s Note** | Serif de alto contraste, sensación editorial y lujo accesible. Evitar en cuerpos largos. |
| **Cuerpo, UI y navegación** | **Geist** | Sans neutra y legible: párrafos, botones, labels, formularios, metadata, breadcrumbs. |
| **Logo / palabra “vibes”** | Tratamiento de marca | En lockup, “Canela” en serif (Editor’s Note) y “vibes” en script/cursiva elegente dentro de contorno fino tipo **píldora** (ver §4). No sustituir el logo por tipografía genérica en headers oficiales. |

### 1.1 Escala sugerida (ajustar en tokens del frontend)

- **Display / H1:** Editor’s Note, peso bold, tracking según diseño (no comprimir en exceso en móvil).
- **H2–H3:** Editor’s Note, pesos intermedios según jerarquía.
- **Body largo:** Geist regular/medium, interlineado generoso (lectura cómoda en móvil).
- **Caption, precios secundarios, legal:** Geist, tamaño menor, mismo color sistema §3.

### 1.2 Implementación

- Cargar **Editor’s Note** y **Geist** (idealmente **Geist Variable** donde aplique) con `font-display: swap`.
- Definir fallbacks de sistema: serif genérica para títulos, `system-ui` para cuerpo hasta carga de Geist.

---

## 2. Tono y estilo

- **Moderno:** grids limpios, tipografía clara, mucho espacio en blanco, fotografía de alta calidad.
- **Fashionista:** composición asimétrica permitida, ritmo editorial (bloques que “respiran”), énfasis en imagen y color.
- **Retro (ligero):** contornos finos, píldoras, pequeños elementos tipo “sticker” o asterisco decorativo, collage / recortes ligeramente rotados en secciones hero o storytelling (no en tablas de checkout).

El crochet se comunica sobre todo con **macro texturas** (hilos, puntos, materiales, naturaleza) y color, no con iconografía infantil de ovillos salvo uso muy puntual.

---

## 3. Color y contraste

### 3.1 Base

- **Fondo principal:** blanco o off-white muy claro (boutique, editorial).
- **Texto principal:** carbón / casi negro (no negro puro `#000` si se busca suavidad; mantener contraste **WCAG** AA mínimo sobre fondo claro).

### 3.2 Acentos (derivados del mood board)

Usar como acentos en gradientes, fotografía, badges y CTAs secundarios — no saturar toda la UI:

- Gradientes vivos (cian, magenta, violeta, toques cálidos).
- Rosas suaves, crema, melocotón.
- Tonos tierra (terracota, flores anaranjadas en fotos).
- Azules profundos y cian en degradados.
- **Home — bloque categorías (MVP):** acento tipo verde bosque para pastilla / flecha de CTA según `Features/home-categorias-productos.md` (`--color-category-accent` provisional `#2a4d3f` hasta token global acordado).

### 3.3 Detalle gráfico

- **Asterisco u ornamentos** en rojo intenso: solo como **acento decorativo** (viñetas editoriales, separadores de sección), nunca como único indicador de estado crítico (combinar con texto/ícono accesible).

---

## 4. Formas y layout

- **Píldoras / cápsulas:** `border-radius` alto en contenedores de imagen, chips de categoría y algunos botones, en línea con el contorno del “vibes” y las franjas del mood board.
- **Contornos finos:** bordes de 1px en inputs, badges o cards secundarias donde encaje el aire retro-moderno.
- **Espacio negativo:** priorizar márgenes amplios; sensación “boutique” frente a densidad tipo marketplace genérico.
- **Asimetría controlada:** hero y landings pueden usar columnas desalineadas, collage de imágenes pequeñas con **rotación leve** (2°–6°) para dinamismo; **catalogo y checkout** mantienen alineación predecible por usabilidad.

---

## 5. Imagen y fotografía

- Fotografía **saturada y contrastada**, detalle macro de texturas (prendas, puntos, naturaleza).
- Recortes en formato cápsula u ovalado en destacados; proporciones consistentes en listados de producto para no romper el ritmo de scan.
- Evitar bancos de imágenes genéricos que contradigan artesanía y color de marca.
- **Carrusel hero (home):** además de fotos estáticas, se permiten **clips cortos en bucle** (MP4) dentro del mismo tile (muted, `playsInline`, sin audio intrusivo). Mantener **variedad** entre textura, lifestyle y producto; no encadenar dos tomas casi idénticas.

---

## 6. Componentes UI (directrices)

- **Botones primarios:** Geist, semibold; forma pill o radio alto; color sólido o borde según paleta final (definir token `--color-primary` en implementación).
- **Cards de producto:** imagen dominante, título puede ser Editor’s Note en una línea o Geist según densidad del grid; precio siempre Geist para alineación numérica.
- **Página catálogo /tienda (`Features/tienda-catalogo-filtros.md`):** cabecera de sección con posible foto editorial + titular display; **rejilla estable** (sin rotación de cards); sidebar o drawer de filtros en **Geist** con ítem activo en superficie suave (`--nav-surface`) y borde `--nav-line`; botones pill alineados a §6; carril **“Recomendaciones para ti”** como scroll horizontal elegante (snap opcional, motion §7). Referencia de **composición** (no de marca ajena): `docs/references/tienda-catalogo-ui-ref.png`.
- **Página ficha de producto `/producto/<slug>` (`Features/tienda-producto-detalle.md`, `Spec/produtc.md` §15):** **dos columnas** en desktop (galería + panel de compra), **migas** en **Geist**, **título** en **Editor’s Note**, **precio y UI** en **Geist**, CTA primario **pill** con tokens §3–§6; galería con imagen dominante y **hasta cuatro** miniaturas seleccionables (**sin** patrón “+N más” en vitrina). **No** importar cabecera tipo marketplace del referente (búsqueda global central, mega menú): la shell sigue **§12** navbar landing. Referencia de **composición** (no de marca ajena): `docs/references/tienda-producto-detalle-ui-ref.png`.
- **Vista de carrito `/carrito` (`Features/carrito-vista.md`, `Spec/produtc.md` §16):** layout tipo **listado + columna resumen** (ver `docs/references/carrito-vista-ui-ref.png` solo como composición); **Geist** en líneas, cupón y totales; CTA **Pagar** primario §6; **sin** pasos de envío/pago en cabecera ni CTA naranja ajenos a tokens; cupón: input + aplicar + quitar, mensajes de error accesibles.
- **Navegación:** Geist; estados hover con subrayado fino o cambio de opacidad, sin ruido visual.
- **Navbar — landing (MVP):** barra **`position: fixed`** en la parte superior del viewport, **altura 80px**, ancho completo, **`background-color: rgba(255,255,255,0.7)`** + **`backdrop-filter: blur(10px)`**, contenedor flex fila centrado (`align-items: center`, `justify-content: center`, `gap: 0`, `padding: 0`, `overflow: hidden`, `box-sizing: border-box`). **Izquierda:** **Productos** + **Colección de temporada** (12px sans); **lockup** centrado: **Canela** bold + **vibes** cursiva en **`var(--font-serif)`**; **derecha:** carrito (icono) + **Contáctanos** (CTA oscuro). Paleta de apoyo alineada a tokens **`--nav-ink`** `#1e1e1e`, **`--nav-surface`** `#eef0f6`, **`--nav-muted`** `#5a6271`, **`--nav-line`** `#d0d8e4`, **`--nav-muted-soft`** `#8a919b`, más blanco y transparente según `Spec/produtc.md` §12.2.4. Contrato completo y a11y: `Spec/produtc.md` §12; comportamiento: `Features/home-navbar.md`.
- **Formularios:** Geist; labels claros; errores con mensaje explícito (accesibilidad), no solo color.

---

## 7. Motion

- Transiciones **cortas** (150–250ms), easing suave en hover de cards y enlaces.
- Parallax o scroll dramático solo si no afecta rendimiento ni mareo; opcional en hero de marca.

### 7.1 Carrusel hero (cinta inferior)

- Marquee horizontal **continuo** (`transform: translate3d`, duración **14s**, `linear`, `infinite`).
- Con **`prefers-reduced-motion: reduce`**, la animación de la cinta se **anula** (cinta fija).
- **Sin** ralentización por hover sobre la cinta (velocidad fija).
- **Máscara de viewport:** el contenedor visible del carrusel usa `mask-image` con gradiente horizontal (fade lateral tipo referencia “premium” / Framer), **sin** capas superpuestas ni blur extra sobre los tiles — solo recorte alfa del viewport.

### 7.2 Niebla inferior de viewport (`.viewport-bottom-atmosphere`)

- Capa **fija** al fondo del viewport (`App.tsx` + `web/src/index.css`), `pointer-events: none`, altura ~**170px**, z-index por debajo del contenido interactivo principal según implementación.
- Efecto: **backdrop-filter** (`blur` + `saturate` suave) y **doble capa** de `linear-gradient` usando tokens de tono frío editorial (`--atmo-ink`, `--atmo-surface`, `--atmo-muted`, `--atmo-line` en canal `r g b` + opacidad en `rgb(... / α)`), más **mask-image** vertical suave para fundir el borde superior del blur.
- Con **`prefers-reduced-transparency: reduce`**, se elimina el blur y se simplifica el degradado (misma clase; reglas en `@media`).

---

## 8. Contenido de referencia (voz en mood board)

Frases alineadas al tono de marca (copy y placeholders de diseño):

- *Somos una marca colombiana estilo boutique dedicada a crear entre hilos y color.*
- *Ideas audaces* · *Variedad de materiales* · *Precisión en cada punto* · *Diseño sin límites*

---

## 9. Coherencia con el stack

- Los tokens (colores, radios, tipografía) deben vivir en el **design system del frontend React** (CSS variables, Tailwind `@theme`, o equivalente) y **no** duplicarse como strings mágicos en componentes sueltos.
- Variables de atmósfera inferior (`--atmo-*` en `.viewport-bottom-atmosphere`) y de carrusel (`--hero-speed`, `--hero-carousel-mask-edge` en `[data-feature='home-hero-carousel']`) son parte del **estilo global** documentado aquí; cambios visibles deben reflejarse en este archivo y en `Spec/produtc.md` §13 cuando afecten contrato de UI. La **página tienda** (`/tienda`) sigue **§14** del SDD y este documento §6 (catálogo); la **ficha de producto** (`/producto/<slug>`) sigue **§15** y §6 (ficha); la **vista de carrito** (`/carrito`) sigue **§16** y §6 (listado, **cupón**, totales, CTA Pagar); cambios de tokens o patrones de card/grid de tienda, de layout de ficha o de carrito deben reflejarse aquí y en `Features/tienda-catalogo-filtros.md` / `Features/tienda-producto-detalle.md` / `Features/carrito-vista.md`.
- Cualquier desviación temporal (campaña) debe documentarse aquí o en anexo de temporada.

---

## 10. Historial

| Versión | Notas |
|---------|--------|
| 1.0 | Creación: Editor’s Note + Geist; estilo moderno / fashionista / retro; reglas derivadas del mood board Canela Vibes. |
| 1.1 | 2026-04-23: §5 vídeo en carrusel; §7.1–7.2 marquee hero, máscara lateral y capa `.viewport-bottom-atmosphere`; §9 referencia a tokens `--atmo-*` y carrusel. |
| 1.2 | 2026-04-23: §3.2 acento provisional bloque categorías home (`--color-category-accent`). |
| 1.3 | 2026-04-23: §6 navbar landing MVP (zonas, tipografía lockup vs ítems, refs a `Spec/produtc.md` §12 / `Features/home-navbar.md`). |
| 1.4 | 2026-04-23: §6 navbar — fixed top, 80px, vidrio 70% + blur 10px, ítems 12px sans, tokens `--nav-*` documentados en spec §2.4. |
| 1.5 | 2026-04-23: §6 navbar — grupo izquierdo Productos + Colección de temporada; carrito icono + contacto CTA. |
| 1.6 | 2026-05-12: §6 — directrices página catálogo `/tienda` (grid estable, sidebar, carril recomendaciones, ref `docs/references/tienda-catalogo-ui-ref.png`). |
| 1.7 | 2026-05-12: §9 — coherencia tokens con `Spec/produtc.md` §14 y feature tienda. |
| 1.8 | 2026-05-14: §6 — directrices ficha `/producto/<slug>` (dos columnas, migas Geist, galería máx. 4 thumbs, ref `docs/references/tienda-producto-detalle-ui-ref.png`); §9 — §15 y feature ficha. |
| 1.9 | 2026-05-14: §6 — directrices vista carrito `/carrito` (§16, `Features/carrito-vista.md`); §9 — coherencia con §16. |
| 2.0 | 2026-05-14: §6 — carrito: referencia `docs/references/carrito-vista-ui-ref.png` (solo composición); bloque **cupón** + resumen subtotal/descuento/total; sin duplicar checkout del mock. |
