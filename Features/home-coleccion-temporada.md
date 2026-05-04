# Feature: Home — Colección de temporada (bloque editorial)

**Página:** Landing / **Home**  
**Orden en layout (recomendado):** **2b** — debajo del bloque **Frase** (`HomeFrase`) y **encima** del bloque **Categorías de productos** (`HomeCategoriasProductos`), dentro del mismo contenedor columnar que agrupa Frase + categorías (`HomePage`), con **mismo ancho útil** (`max-w-[1920px]`, paddings horizontales alineados a Frase / categorías).

**Referencia de inspiración (solo jerarquía y ritmo, no copy ni marca ajena):** composición centrada en columna — titular display grande en **serif**, párrafo secundario en **sans**, **dos CTAs en píldora** en fila (primario relleno oscuro, secundario superficie clara), y debajo un **bloque visual ancho** con **esquinas muy redondeadas** y fondo tipo gradiente / atmósfera editorial. **La implementación debe seguir** `architecture/system-design.md` (tipografías Editor’s Note / Geist o stand-ins del repo, paleta boutique, acentos de mood board), **`Spec/produtc.md` §12** (ruta canónica de colección) y **no** reproducir textos, colores tierra genéricos ni layout de terceros.

> **TODO (marca):** si se versiona una captura en repo, colocarla en `docs/references/` con nombre acordado (p. ej. `home-coleccion-temporada-inspo.png`) y enlazarla aquí; hasta entonces la inspiración puede vivir solo como referencia externa / sesión de diseño.

---

## 1. Objetivo

Presentar en la **home** un **bloque editorial centrado** que destaque la **colección de temporada**: mensaje breve, **dos acciones claras** (ir a la vista de colección y volcar a la tienda general) y un **módulo visual** que refuerce sensación **boutique / fashionista** (gradientes, textura o imagen heroica alineada a §5 de `system-design.md`), sin duplicar la función de la **card** “Colección de temporada” del grid de categorías (esa sigue siendo acceso rápido; este bloque es **narrativa + emoción**).

---

## 2. Alcance / fuera de alcance

| En alcance (MVP) | Fuera de alcance (MVP) |
|------------------|-------------------------|
| Sección estática en React con copy acordado en §4 | CMS o API para titular / imagen dinámica |
| Enlaces a **`/coleccion/temporada`** y **`/tienda`** | Contador de productos, stock, fechas de campaña en tiempo real |
| Layout responsive (móvil / tablet / desktop) | Vídeo embebido con botón “play” en CTA secundario (opcional post-MVP; ver §6) |
| Cumplimiento WCAG AA, foco visible, `prefers-reduced-motion` en animaciones decorativas | Paridad píxel con imagen de inspiración ajena |

---

## 3. Estructura (wire lógico)

| Zona | Contenido | Semántica sugerida |
|------|-------------|-------------------|
| **Cabecera de sección** | Titular editorial + subtítulo (una o dos líneas máx.) | `section` + `h2` titular (único `h2` del bloque) |
| **Acciones** | Dos botones/enlaces tipo **píldora**: primario + secundario | `nav` secundario opcional o grupo `role="group"` `aria-label="Acciones de colección"` |
| **Módulo visual** | Contenedor ancho, ratio mínimo legible, fondo degradado y/o imagen de marca | `div` decorativo con `aria-hidden="true"` si no aporta información; si hay foto con mensaje, `img` + `alt` acordado |

---

## 4. Copy y rutas (MVP — provisional hasta cierre de marca)

| Elemento | Texto provisional (ES) | Notas |
|----------|------------------------|--------|
| **Titular (`h2`)** | **Colección de temporada** | Puede sustituirse por titular más editorial (p. ej. curado por marketing) sin cambiar la **intención** del bloque. |
| **Subtítulo** | *Prendas de crochet y accesorios pensados para vestir esta temporada con color y textura.* | Geist; máx. ~160 caracteres en desktop; permitir salto de línea natural en móvil. |
| **CTA primario** | **Ver colección** | Destino: **`/coleccion/temporada`** (canónico `Spec/produtc.md` §12, `nav.coleccion-temporada`). |
| **CTA secundario** | **Explorar tienda** | Destino: **`/tienda`**. Estilo píldora **superficie clara** + texto carbón (no copiar “play” de la referencia salvo decisión explícita). |

---

## 5. Línea gráfica (coherencia Canelavibes)

- **Fondo de sección:** continuidad con home — blanco / off-white (`bg-white` o token equivalente al bloque Frase/categorías).
- **Titular:** **serif display** (`var(--font-serif)` / Fraunces u stand-in Editor’s Note), peso **bold o semibold**, color carbón **`#2b2c36`** (alineado a hero y cards de categorías).
- **Subtítulo:** **Geist**, color secundario **`#5a6271`** o **`#757575`** según contraste sobre fondo; interlineado generoso (`system-design.md` §1).
- **CTA primario:** Geist semibold; **pill** (`border-radius` alto); fondo **`#1e1e1e`** o token **`--nav-ink`**; texto blanco — coherente con CTA “Contáctanos” de navbar.
- **CTA secundario:** pill con fondo **superficie muy clara** (`#eef0f6` / `--nav-surface` o blanco con borde fino **`#d0d8e4`** / `--nav-line`), texto **`#2b2c36`**; hover con transición **150–250ms** (`system-design.md` §7).
- **Disposición CTAs:** en **desktop** y **tablet ancha**, **fila** horizontal centrada con `gap` mínimo **12px** (aumentar a **16px** en `sm+` si mejora tacto). En **móvil estrecho**, **apilar** en columna (`flex-col`), mismo ancho máximo razonable (p. ej. `max-w-xs` centrado o ancho completo con padding lateral del contenedor).
- **Módulo visual inferior:**
  - Contenedor **ancho completo** del área útil de la sección, **ratio** recomendado **16 / ~6** a **16 / ~9** en desktop (ajustable con `clamp` en altura mínima).
  - **Border-radius** generoso (**24px–32px** o mayor si no compite con tiles del hero a **80px** — preferir **una** escala coherente con categorías **16–24px** o subir solo este bloque a **28px** documentado aquí).
  - Fondo: **gradiente editorial** usando acentos permitidos en `system-design.md` §3.2 (cian, magenta, violeta, melocotón, tierra suave) en suavidad — **no** pantalla saturada tipo neón que rompa boutique.
  - **Patrón decorativo** (p. ej. puntos / grilla suave como la inspiración): solo si **no** reduce legibilidad ni contraste; marcar `aria-hidden="true"`; con **`prefers-reduced-motion: reduce`**, **sin** animación de escala u opacidad en el patrón.
- **Imagen real (opcional MVP):** si se usa foto de campaña, **`object-fit: cover`**, mismas reglas de calidad que `system-design.md` §5; placeholder en `public/` hasta arte final.

---

## 6. Layout responsive

- **Desktop:** columna centrada; titular y subtítulo **centrados** en eje horizontal; CTAs centrados; módulo visual **ancho completo** del contenedor de sección.
- **Tablet:** misma lógica; aumentar padding horizontal si el contenedor padre ya lo hace (`sm:px-6`, `lg:px-8`).
- **Móvil:** misma jerarquía vertical; CTAs apilados; módulo visual con altura mínima táctil razonable y sin recortes absurdos (ajustar `min-height` con `clamp`).

---

## 7. Accesibilidad

- Un solo **`h2`** por bloque; las cards de categorías deben usar **`h3`** o estructura que no choque con este `h2` (coordinar con `Features/home-categorias-productos.md`).
- Contraste de textos y de CTAs según **WCAG 2.1 AA**.
- Foco visible en enlaces-botón; orden de tabulación: titular (si es enlace, evitar — titular no enlazar por defecto) → CTA primario → CTA secundario → siguiente sección.
- **Decoración:** no usar solo color para estados; combinar con borde o peso.

---

## 8. Criterios de aceptación

- [x] La sección aparece en **home** en el orden documentado en cabecera (entre Frase y Categorías salvo decisión explícita de producto registrada aquí).
- [x] Titular + subtítulo + textos de CTA coinciden con §4 o con versión **aprobada** y reflejada en historial de este documento.
- [x] **Ver colección** navega a **`/coleccion/temporada`**; **Explorar tienda** a **`/tienda`**.
- [x] Tipografía: **serif** en titular, **Geist** en resto; colores alineados a §5 y `system-design.md`.
- [x] Dos CTAs en **píldora**, layout fila en desktop / columna en móvil estrecho según §6.
- [x] Módulo visual con radios grandes y tratamiento de fondo acorde a marca; sin texto crítico solo dentro del degradado sin contraste suficiente.
- [x] `prefers-reduced-motion` respetado en cualquier animación decorativa del bloque.
- [x] Mismo **max-width** y **paddings** horizontales que el bloque contenedor de Frase + categorías (paridad de márgenes).

---

## 9. Dependencias de datos / API

- **MVP:** ninguna; contenidos en constantes / i18n local del componente.
- **Post-MVP:** opcional lectura de CMS o endpoint de “campaña activa” (titular, imagen, fechas) — documentar en OpenAPI y ampliar este feature cuando exista contrato.

---

## 10. Implementación sugerida (`web/`)

- Componente raíz: **`HomeColeccionTemporada`** en `web/src/coleccion-temporada/HomeColeccionTemporada.tsx`.
- Estilos: `web/src/coleccion-temporada/homeColeccionTemporada.css`.
- **`HomePage.tsx`:** sección entre `<HomeFrase />` y `<HomeCategoriasProductos />` (2026-04-23).

---

## 11. Referencias cruzadas

- `architecture/system-design.md` — tipografía, color, motion, fotografía.  
- `Spec/produtc.md` §12 — ruta **`/coleccion/temporada`**.  
- `Features/home-hero.md`, `Features/home-frase.md`, `Features/home-categorias-productos.md` — convivencia en home.  
- `Spec/produtc.md` §7 — resumen UX home.  
- **`tasks/task-home-coleccion-temporada.md`** — tarea de implementación enlazada a este feature.

---

## 12. Historial

| Fecha | Cambio |
|-------|--------|
| 2026-04-23 | Creación del feature: bloque editorial “Colección de temporada” en home; inspiración abstracta; copy y tokens MVP; criterios de aceptación e implementación sugerida. |
| 2026-04-23 | Tarea SDD: `tasks/task-home-coleccion-temporada.md` (estado inicial `todo`). |
| 2026-04-23 | Implementación MVP: `HomeColeccionTemporada` + CSS; integración en `HomePage.tsx`; tarea en `done`. |
