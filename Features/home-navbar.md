# Feature: Home — Navbar (landing)

**Nota (2026):** contrato de rutas y módulos en **`Spec/produtc.md` §12**. Tipografía y tono en **`architecture/system-design.md`**. Implementación en `web/` (React + TypeScript + Tailwind según el repo).

## Objetivo

Barra de **navegación principal** en la landing con **Productos**, **Colección de temporada**, **Carrito** (icono), **Contáctanos** (CTA) y el **lockup de marca centrado** (texto “Canela” + “vibes” como en el hero hasta disponer de logo gráfico). El **inicio** es solo el lockup (`/`).

## Alcance / fuera de alcance

- **En alcance:** componente de navbar reutilizable en la home; enlaces según tabla del spec; lockup central clicable a `/`; estados hover/focus; layout responsive que no rompa accesibilidad; convivencia con el bloque hero (espacio superior).
- **En alcance (MVP):** rutas `/tienda`, `/coleccion/temporada` y `/contacto` pueden resolverse a **páginas placeholder** mientras no existan vistas definitivas. La ruta **`/carrito`** sigue el contrato **`Spec/produtc.md` §16** y **`Features/carrito-vista.md`** (implementación: `tasks/task-carrito-vista.md`); hasta completarla puede mostrarse stub acordado.
- **Fuera de alcance (MVP):** badge con número de ítems del carrito desde API; mega-menús; internacionalización de labels; sustitución del lockup por asset gráfico sin tarea de diseño explícita.
- **Fuera de alcance:** enlaces a **La marca** y **Novedades** (siguen en visión `Spec/produtc.md` RF-11 ampliado; no forman parte de esta barra MVP salvo decisión de producto posterior).

## Estructura (wire lógico)

| Zona | Contenido |
|------|-----------|
| **Izquierda** | Enlaces **Productos** (`/tienda`), **Colección de temporada** (`/coleccion/temporada`). |
| **Centro** | Lockup texto **Canela** (bold) + **vibes** (italic, lowercase), enlace a `/`. |
| **Derecha** | **Carrito** (`/carrito`) como icono con `aria-label`; **Contáctanos** (`/contacto`) como botón primario. |

En viewports estrechos, la disposición puede apilar o compactar siempre que **los destinos** (dos enlaces izquierda + lockup + carrito + contacto) permanezcan operables y el orden de foco sea lógico.

## Diseño (system design + hero)

### Contenedor de la barra (obligatorio)

Alineado a **`Spec/produtc.md` §12.2.4**:

| Propiedad | Valor |
|-----------|--------|
| Posición | `position: fixed; top: 0; left: 0; right: 0` (viewport); `z-index` por encima del `main` |
| Altura | `80px` (fija) |
| Layout | `display: flex`; `flex-direction: row`; `align-items: center`; `justify-content: center`; `gap: 0` en el wrapper raíz; `box-sizing: border-box`; `padding: 0`; `overflow: hidden` |
| Fondo | `background-color: rgba(255, 255, 255, 0.7)` |
| Cristal | `backdrop-filter: blur(10px)` (y prefijo `-webkit-` si aplica) |
| Opacidad | `opacity: 1` |

Con **`prefers-reduced-transparency: reduce`**, eliminar o atenuar `backdrop-filter` y reforzar el fondo sólido/semiopaco para mantener contraste (misma línea que `.viewport-bottom-atmosphere`).

### Tipografía y color

- **Ítems texto izquierda y Contáctanos:** `font-size: 12px` (texto); **`font-family: sans-serif`** en contrato → **`var(--font-sans)`** (Geist); color según tokens **`--nav-ink`** / **`--nav-muted`** donde aplique; contraste **WCAG AA**. **Carrito:** icono con color heredado de tokens; **Contáctanos:** CTA fondo oscuro / texto blanco según implementación.
- **Lockup central:** serif **`var(--font-serif)`**, color **`#2b2c36`**; puede superar **12px** si mejora jerarquía y accesibilidad.
- **Tokens:** implementar `--nav-ink`, `--nav-surface`, `--nav-muted`, `--nav-line`, `--nav-muted-soft`, `--nav-white`, `--nav-transparent` con los valores hex del spec (no usar en CSS los UUID de Framer salvo comentario de trazabilidad).

### Convivencia con el hero

- Reservar **≥ `80px`** de offset vertical bajo la barra (`padding-top` en `main` y/o hero, sin sumar dos veces el mismo espacio).
- Opcional: borde inferior `1px` con `--nav-line` o `#e5e4e7`.

## Flujos principales

1. Usuario entra a la home → ve **Productos**, **Colección de temporada**, lockup, icono **Carrito** y **Contáctanos**.
2. Clic en **Productos** → `/tienda` (lista o placeholder de tienda).
3. Clic en **Colección de temporada** → `/coleccion/temporada` (placeholder MVP).
4. Clic en **Carrito** → `/carrito` (carrito o placeholder).
5. Clic en **Contáctanos** → `/contacto` (formulario o placeholder).
6. Clic en **lockup** → `/` vía **React Router**; desde otra ruta vuelve a la home sin recarga completa de documento.

## Criterios de aceptación

- [x] Existe un `<nav>` con `aria-label` coherente (p. ej. *Navegación principal*).
- [x] **Productos**, **Colección de temporada**, carrito (icono), **Contáctanos** y rutas según `Spec/produtc.md` §12.
- [x] El lockup centrado reproduce el tratamiento tipográfico **Canela** (bold) + **vibes** (italic, minúsculas), enlace a `/` con `aria-label` de marca.
- [x] Contraste y foco visible en todos los enlaces (WCAG AA sobre fondo claro).
- [x] Layout responsive: sin desbordes horizontales no intencionales en viewport **320px**; sin enlaces solo con hover (siempre clicables/táctiles).
- [x] El hero no queda oculto bajo la barra: compensación **≥ 80px** según §2.4 del spec (padding o `scroll-margin` coherente).
- [x] Barra **`position: fixed`** arriba, **80px** alto, **`rgba(255,255,255,0.7)`** + **`backdrop-filter: blur(10px)`**, layout flex según tabla de diseño; degradación con `prefers-reduced-transparency`.
- [x] Enlaces de módulo a **12px** sans (Geist); tokens `--nav-*` según spec.
- [x] Ningún cambio de contrato de rutas sin actualizar `Spec/produtc.md` §12 y este feature.

## Dependencias de datos/API

Ninguna en MVP (enlaces estáticos). Futuro contador de carrito: dependerá de API/sesión documentada aparte.

## Archivos de implementación (web)

- `web/src/layout/HomeNavbar.tsx`, `web/src/layout/homeNavbar.css`
- `web/src/pages/HomePage.tsx`, `web/src/pages/MvpStubPage.tsx`
- `web/src/App.tsx` (`Routes` + `<HomeNavbar />`), `web/src/main.tsx` (`BrowserRouter`)
- Dependencia: `react-router-dom`

## Referencias

- `Spec/produtc.md` §12  
- `Spec/produtc.md` (RF-11, visión navegación)  
- `architecture/system-design.md`  
- `Features/home-hero.md` (coherencia lockup / hero)  
- `tasks/task-home-navbar.md`
