# Documento de Diseño de Software (SDD)

## Proyecto: Canelavibes

**Versión del documento:** 2.1  
**Fecha:** 12 de mayo de 2026  
**Tipo de producto:** Sitio web e-commerce para marca de ropa en crochet

---

## 1. Introducción

### 1.1 Propósito

Este documento describe el diseño y los requisitos del producto digital **Canelavibes**: una tienda en línea donde clientes pueden explorar categorías de prendas, conocer la identidad de la marca y enterarse de novedades.

### 1.2 Alcance

Incluye la definición funcional del sitio público (vitrina + compra), secciones de marca y comunicación de novedades. No sustituye contratos legales, políticas de privacidad ni manuales de operación logística; esas piezas se referenciarán como entregables complementarios.

Los contratos de producto de **navegación landing**, **hero (carrusel)** y **tienda / catálogo con filtros** viven en **§12**, **§13** y **§14** de este mismo documento (no hay archivos de spec de producto paralelos para esos módulos). Contratos técnicos transversales REST y base de datos siguen en **`Spec/api_spec.md`** y **`Spec/db_schema.md`**.

### 1.3 Definiciones

| Término | Definición |
|--------|------------|
| **Canelavibes** | Marca de ropa hecha a crochet (ganchillo). |
| **E-commerce** | Plataforma web para mostrar catálogo y completar ventas en línea. |
| **Novedades** | Contenido editorial: lanzamientos, colecciones, noticias o actualizaciones de la marca. |

---

## 2. Visión del producto

### 2.1 Resumen ejecutivo

Canelavibes necesita un **sitio e-commerce** coherente con una marca artesanal y cuidada: navegación clara por **categorías**, una sección que explique **qué es la marca** (historia, valores, proceso), y un espacio de **novedades** para fidelizar y anunciar lanzamientos.

### 2.2 Objetivos de negocio

- Aumentar visibilidad y reconocimiento de la marca.
- Facilitar la compra de prendas en crochet de forma ordenada por categorías.
- Comunicar identidad y diferenciación frente a producto genérico o fast fashion.
- Publicar novedades para generar retorno al sitio y apoyar campañas.

### 2.3 Usuarios objetivo

| Perfil | Necesidad principal |
|--------|---------------------|
| Comprador | Encontrar productos por categoría, ver detalles, precio y comprar con confianza. |
| Curioso / seguidor | Entender la marca y seguir actualizaciones en novedades. |
| Administrador de marca (futuro) | Gestionar productos, categorías y entradas de novedades vía backoffice contra API Nest documentada en OpenAPI. |

---

## 3. Requisitos funcionales

### 3.1 Catálogo y categorías

- **RF-01:** El sitio debe mostrar un listado de **categorías** de producto (ej.: tops, vestidos, accesorios, conjuntos; definición final según catálogo real).
- **RF-02:** Debe existir una vista de **tienda / catálogo** (`/tienda`) que liste productos en **rejilla** con, como mínimo, **imagen, nombre y precio**, con **paginación** cuando el volumen lo requiera.
- **RF-02b:** En la vista de tienda, el usuario puede **filtrar** el listado por: **categoría** (slug), **rango de precio** (mínimo y/o máximo, inclusivo), **material** (uno o varios; lógica **OR** entre materiales y **AND** con el resto de ejes) y **búsqueda por texto** (`q`, opcional, ver **§14**). Parámetros de URL, validaciones y modelo: **§14**; UI (cabecera, rejilla, recomendaciones): **`Features/tienda-catalogo-filtros.md`**.
- **RF-03:** Cada producto tiene **ficha de detalle**: galería de imágenes, descripción, materiales o cuidados si aplica, tallas o medidas, disponibilidad y acción de compra (añadir al carrito / comprar).

### 3.2 E-commerce (flujo de compra)

- **RF-04:** Carrito de compras con posibilidad de modificar cantidades y eliminar ítems.
- **RF-05:** Checkout con datos de envío y método de pago acorde a la región y proveedores elegidos (definición técnica en fase de implementación).
- **RF-06:** Confirmación de pedido visible al usuario (pantalla y/o correo según integración).

### 3.3 La marca (“Quiénes somos” / “La marca”)

- **RF-07:** Sección dedicada que responda: qué es Canelavibes, propuesta de valor, proceso artesanal (crochet), y opcionalmente la persona o equipo detrás de la marca.
- **RF-08:** Coherencia visual y de tono con el resto del sitio (tipografía, paleta, fotografía de producto y lifestyle).

### 3.4 Novedades

- **RF-09:** Listado de **novedades** ordenado por fecha (más reciente primero).
- **RF-10:** Página de detalle por novedad (texto enriquecido, imágenes, enlace a productos relacionados si aplica).

### 3.5 Navegación y piezas transversales

- **RF-11:** Navegación principal del sitio. **Landing (MVP):** barra superior de la home con **Home**, **Productos** (tienda), **Carrito**, **Contáctanos** y **lockup de marca centrado** (texto “Canela” + “vibes” hasta logo gráfico); contrato de rutas, orden y accesibilidad en **§12**; comportamiento en **`Features/home-navbar.md`**. **Visión ampliada:** el menú global puede incluir además La marca, Novedades y variantes de “Tienda” sin romper las rutas canónicas ya fijadas para la barra landing.
- **RF-12:** Pie de página con enlaces a políticas (envíos, devoluciones, privacidad) y redes sociales cuando existan.

---

## 4. Requisitos no funcionales

| ID | Categoría | Descripción |
|----|-----------|-------------|
| **RNF-01** | Rendimiento | Carga perceptible rápida en móvil; imágenes optimizadas (formato y tamaño). |
| **RNF-02** | Accesibilidad | Contraste legible, textos alternativos en imágenes, estructura semántica HTML. |
| **RNF-03** | Seguridad | Conexión HTTPS; manejo seguro de datos de pago según proveedor (PCI delegado cuando sea posible). |
| **RNF-04** | Responsive | Diseño adaptable a móvil, tablet y escritorio. |
| **RNF-05** | SEO | URLs claras, metadatos por página, datos estructurados para productos en el frontend React. |
| **RNF-06** | Stack acordado | Frontend React + TypeScript; backend NestJS + TypeScript; PostgreSQL + Prisma; contrato API en OpenAPI; auth JWT con refresh. Detalle en `architecture/architecture.md`, `Spec/api_spec.md` y `Spec/db_schema.md`. |

---

## 5. Arquitectura lógica (alto nivel)

```
┌─────────────────────────────┐
│  Frontend: React + TS      │
└──────────────┬──────────────┘
               │ HTTPS, JSON REST `/api/v1`
               ▼
┌─────────────────────────────┐
│  Backend: NestJS + TS       │
│  Dominios, DTOs, OpenAPI      │
│  Auth: JWT + refresh token    │
└──────────────┬──────────────┘
               │ Prisma
               ▼
┌─────────────────────────────┐
│  PostgreSQL                  │
└─────────────────────────────┘
```

Integraciones externas (pasarela de pago, email) se conectan desde el backend; el detalle técnico y reglas de ingeniería viven en **`architecture/architecture.md`**.

---

## 6. Modelo de información (conceptual)

### 6.1 Entidades principales

- **Categoría:** nombre, slug, descripción opcional, orden de visualización.
- **Material (faceta de catálogo):** nombre visible, slug estable; asociación **N:M** con producto para filtros y ficha.
- **Producto:** nombre, descripción, **precio** (unidad monetaria del storefront), **slug**, imágenes, categoría(s), **materiales** (vía entidad Material), stock o modo “bajo pedido”, atributos (talla, color).
- **Novedad:** título, fecha, cuerpo, imagen destacada, productos relacionados opcionales.
- **Pedido** (post-MVP según prioridad): líneas de pedido, totales, estado, datos de envío.

---

## 7. Experiencia de usuario (resumen)

- **Home:** hero de marca, destacados de producto o categoría, acceso rápido a novedades; **navbar landing** (**§12**; `Features/home-navbar.md`, `tasks/task-home-navbar.md`). Detalle de la **cinta del hero** (lista `HERO_SLIDES`, fotos + vídeo, bucle duplicado, máscara lateral, 14s, marcos A/B, 180px): **§13**. Bloque **frase** (`Content`): `Features/home-frase.md` y chips en `public/frase/`. **Bloque editorial “Colección de temporada”** (entre frase y categorías, salvo que el feature indique otro orden): `Features/home-coleccion-temporada.md`. **Bloque categorías** (debajo de frase y del bloque editorial si ambos están activos): `Features/home-categorias-productos.md` y tarea `tasks/task-home-categorias-productos.md`.
- **Tienda / catálogo:** listado en `/tienda` con cabecera de sección, búsqueda (`q`), filtros (**§14**), rejilla, paginación y carril **Recomendaciones para ti**; detalle UI en **`Features/tienda-catalogo-filtros.md`** y referencia `docs/references/tienda-catalogo-ui-ref.png`.
- **Producto:** galería + información de compra clara.
- **La marca:** narrativa visual y textual breve y memorable.
- **Novedades:** feed editorial limpio, compartible en redes.

---

## 8. Fases sugeridas

| Fase | Contenido |
|------|-----------|
| **MVP** | Home, categorías, fichas de producto, carrito y checkout básico, página “La marca”, listado y detalle de novedades. |
| **Post-MVP** | Cuenta de usuario, wishlist, newsletter, multi-idioma, integraciones avanzadas de envío y CRM. |

---

## 9. Riesgos y supuestos

- **Supuesto:** Existe o existirá fotografía de producto y guía de marca (colores, logo) para implementar UI.
- **Riesgo:** Inventario manual o bajo pedido puede requerir textos legales y expectativas de tiempo de entrega muy claros.
- **Riesgo:** Elección de pasarela de pago y logística condiciona alcance del MVP.

---

## 10. Historial de cambios

| Versión | Fecha | Autor / Notas |
|---------|-------|----------------|
| 1.0 | 2026-04-22 | Creación inicial del SDD para Canelavibes. |
| 1.1 | 2026-04-22 | Stack técnico acordado (React, NestJS, Prisma, PostgreSQL, OpenAPI, JWT+refresh); sección 5 y RNF alineados a `architecture/` y `Spec/`. |
| 1.2 | 2026-04-23 | Home hero: spec de UI del carrusel (`Spec/home_hero_ui.md`) y referencia en UX; proceso de documentación SDD con agente dedicado en `agents/experto-sdd-especificaciones.md` (ver `agents/README.md`). |
| 1.3 | 2026-04-23 | UX home: carrusel con vídeos MP4, máscara y frase con assets de marca en `public/`; alineado a `Spec/home_hero_ui.md` y `Features/home-hero.md`. |
| 1.4 | 2026-04-23 | Home: feature + task **categorías de productos** (cards colección temporada + cuatro categorías); referencia `docs/references/home-categorias-cards-ref.png`. |
| 1.5 | 2026-04-23 | Home: bloque categorías implementado en frontend (`web/src/categorias/*`), enlaces provisionales `/tienda?categoria=`. |
| 1.6 | 2026-04-23 | RF-11 y §7 UX: navbar landing MVP (`Spec/home_landing_nav.md`, `Features/home-navbar.md`, `tasks/task-home-navbar.md`). |
| 1.7 | 2026-04-23 | Home: bloque editorial **Colección de temporada** en landing — `Features/home-coleccion-temporada.md`; §7 UX actualizado (orden respecto a frase y categorías). |
| 1.8 | 2026-05-04 | Navegación landing y contrato UI del hero integrados en **§12** y **§13**; `Spec/home_landing_nav.md` y `Spec/home_hero_ui.md` quedan como punteros al mismo contenido. |
| 1.9 | 2026-05-12 | Tienda: **RF-02** ampliado a listado paginado; nuevo **RF-02b** (filtros categoría, precio, material); modelo §6.1 con **Material** y **precio/slug** en producto; §7 y §11 enlazan a **`Spec/tienda_catalogo.md`** y feature/tarea asociados. |
| 2.0 | 2026-05-12 | **Unificación de specs de producto:** contenido de `Spec/tienda_catalogo.md` incorporado como **§14**; eliminados `Spec/home_hero_ui.md`, `Spec/home_landing_nav.md` y `Spec/tienda_catalogo.md` (todo el contrato de producto de vitrina vive en este documento **§12–§14**). Referencias internas y §11 actualizados. |
| 2.1 | 2026-05-12 | **§14:** `q` opcional; bloque recomendaciones; cabecera tienda remitida a feature + PNG ref; **§14.4** impacto `web/` ampliado; **§7** tienda; **RF-02b** incluye búsqueda. |

---

## 11. Documentación y SDD

- **Features** (`Features/*.md`): comportamiento por pantalla / módulo.  
- **Tasks** (`tasks/*.md`): entregables enlazados a feature y spec.  
- **Contrato de producto (vitrina / tienda / home):** este documento **§12** (navbar landing), **§13** (hero carrusel), **§14** (tienda: listado, filtros, URL, API); tienda — feature `Features/tienda-catalogo-filtros.md`, tarea `tasks/task-tienda-catalogo-filtros.md`.  
- **Agente SDD:** para mantener alineados `Spec/`, `Features/` y `tasks/` en orden *spec → feature → task*, usar el perfil descrito en `agents/experto-sdd-especificaciones.md`.

---

## 12. Navegación superior — Landing (home)

**Tipo:** contrato de información (IA), rutas canónicas MVP, accesibilidad y semántica.  
**Alcance:** barra global visible en la **landing** (home pública) antes de router multi-página completo.  
**Implementación de UI detallada:** `Features/home-navbar.md` + `architecture/system-design.md`.

### 12.1 Contexto

La home de Canelavibes necesita una **barra de navegación persistente** con acceso rápido a módulos comerciales y de contacto, y un **lockup de marca centrado** coherente con el hero. Este apartado fija **nombres**, **orden**, **destinos de enlace MVP** y **reglas transversales** para que diseño y desarrollo no diverjan del resto de este SDD.

### 12.2 Decisión / contrato

#### 12.2.1 Módulos (ítems de navegación)

| ID | Etiqueta visible (ES) | Rol | Ruta canónica MVP | Notas |
|----|-------------------------|-----|-------------------|--------|
| `nav.productos` | Productos | Acceso al catálogo / tienda | `/tienda` | Alineado a enlaces provisionales de categorías (`/tienda?categoria=…`). |
| `nav.coleccion-temporada` | Colección de temporada | Destacado temporada / editorial | `/coleccion/temporada` | Placeholder MVP; slug al confirmar con catálogo / OpenAPI. |
| `nav.carrito` | Carrito | Vista de carrito | `/carrito` | Icono en barra; página puede ser placeholder hasta checkout. |
| `nav.contacto` | Contáctanos | Contacto o formulario | `/contacto` | CTA primario en barra; puede ser placeholder MVP; **no** `mailto:` como única solución sin criterio en feature. |
| *(implícito)* | Inicio | Ir al inicio | `/` | **Lockup** central (marca), no ítem de texto en la izquierda. |

#### 12.2.2 Lockup de marca (centro)

- **Posición:** centro de la barra en el eje horizontal (entre grupo izquierdo y grupo derecho, o equivalente accesible en responsive).
- **Contenido MVP:** texto **“Canela”** + **“vibes”** con el mismo tratamiento tipográfico que el título del hero (`Features/home-hero.md`): **“Canela”** en serif display **bold** (sentence case); **“vibes”** en **cursiva**, peso más ligero, **minúsculas**.
- **Enlace:** el lockup completo es un único enlace a **`/`** (home), con `aria-label` explícito p. ej. *Canela Vibes, ir al inicio*.
- **Sustitución futura:** cuando exista logo vectorial/raster oficial, se reemplaza el texto manteniendo misma semántica (`<a href="/">` + texto alternativo si la imagen falla).

#### 12.2.3 Orden visual en desktop

`[ Productos | Colección de temporada ] — [ Lockup marca ] — [ Carrito (icono) | Contáctanos ]`

El orden de **tabulación** debe seguir el orden visual (izquierda → derecha) o, si el DOM difiere por responsive, un orden que **no desorient** a teclado + lector de pantalla (sin trampas de foco).

#### 12.2.4 Posición y cromática de la barra (contrato visual)

- **Posición:** la barra permanece **`position: fixed`**, pegada al **borde superior** del viewport (`top: 0`), **ancho completo** (`width: 100%`), visible al hacer scroll. Debe llevar **`z-index`** por encima del contenido principal (valor concreto en implementación, coherente con `Features/home-navbar.md`).
- **Caja:** `box-sizing: border-box`; **`height: 80px`** (fija); **`padding: 0`** en el contenedor exterior; **`display: flex`**, **`flex-direction: row`**, **`align-items: center`**, **`justify-content: center`** (eje principal centrado para el grupo de la barra; las tres zonas izq / centro / der se resuelven con layout interno sin romper este contrato); **`gap: 0`** en el contenedor raíz de la barra salvo override documentado en el feature; **`overflow: hidden`**.
- **Cristal / fondo:** **`background-color: rgba(255, 255, 255, 0.7)`** y **`backdrop-filter: blur(10px)`** (con degradación documentada si `prefers-reduced-transparency: reduce`).
- **Tipografía base de ítems de menú** (Productos, Colección de temporada, Contáctanos): **`font-family: sans-serif`** en contrato (en código: **Geist** / `var(--font-sans)`); **`font-size: 12px`**. **Carrito** es control **iconográfico** con etiqueta accesible (`aria-label`). El **lockup** mantiene **serif** según §12.2.2 y puede usar tamaño ligeramente mayor si hace falta contraste AA.
- **Tokens de color** (referencia diseño / Framer; usar nombres semánticos en código):

| Token semántico (recomendado en CSS) | Valor hex / rgba | Nota (origen Framer) |
|--------------------------------------|------------------|----------------------|
| `--nav-ink` | `#1e1e1e` | texto / elementos oscuros |
| `--nav-surface` | `#eef0f6` | superficie fría clara |
| `--nav-muted` | `#5a6271` | texto secundario |
| `--nav-line` | `#d0d8e4` | líneas / bordes suaves |
| `--nav-muted-soft` | `#8a919b` | muted alterno |
| `--nav-white` | `#ffffff` | blanco sólido |
| `--nav-transparent` | `transparent` | equivalente a `#fff0` |

*(IDs originales exportados, solo trazabilidad: `--token-95cd14f3-…` → ink; `--token-bd5f5d60-…` → surface; `--token-4217bed3-…` → muted; `--token-c8d20712-…` → line; `--token-d7788a5d-…` → muted-soft; `--token-a8c63c1f-…` → white; `--token-a6a06734-…` → transparent.)*

- **Opacidad:** barra visible **`opacity: 1`**.
- **Suavizado:** **`-webkit-font-smoothing`** según baseline del proyecto (p. ej. `antialiased` alineado a `body`).

### 12.3 Reglas

1. **Contraste:** texto e iconos de la barra cumplen **WCAG 2.1 AA** sobre el fondo elegido (blanco u off-white del system design).
2. **Semántica:** contenedor `<nav>` con `aria-label` p. ej. *Principal* o *Navegación principal*.
3. **Estado actual:** el ítem cuya ruta coincide con la página activa debe llevar **estado visual** y `aria-current="page"` cuando aplique (en SPA/router al introducirse).
4. **Teclado:** todos los controles interactivos son alcanzables con `Tab`; foco visible.
5. **Rutas:** cualquier cambio de slug (`/tienda`, `/coleccion/temporada`, `/carrito`, `/contacto`) actualiza **§12** y `Features/home-navbar.md` en el mismo cambio.

### 12.4 Impacto

| Área | Impacto |
|------|---------|
| `web/` | Nuevo componente shell (navbar) montado sobre o encima del `main` / layout de `App.tsx` según feature. |
| `Features/home-hero.md` | El hero deja de ser el único “header” perceptivo; convivencia con barra fija (espaciado `padding-top` o `scroll-margin` documentado en feature). |
| API / OpenAPI | **Ninguno** en MVP (navegación estática). Contador de carrito vía API queda **fuera de alcance** salvo nuevo spec. |

### 12.5 Cambios (historial del spec de navbar)

| Fecha | Versión | Motivo |
|-------|---------|--------|
| 2026-04-23 | 1.0 | Creación: navbar landing con cuatro módulos + lockup textual centrado; rutas MVP y reglas a11y. |
| 2026-04-23 | 1.1 | Barra **fixed** top; altura **80px**; fondo **blanco 70%** + **backdrop blur 10px**; ítems **12px** sans; tokens de color tomados de export Framer mapeados a nombres semánticos. |
| 2026-04-23 | 1.2 | Grupo izquierdo: **Productos** + **Colección de temporada** (`/coleccion/temporada`); inicio solo vía lockup; carrito como icono y contacto como CTA en §12.2.1 / §12.2.3. |
| 2026-05-04 | 1.3 | Texto incorporado a este SDD como §12; archivo `Spec/home_landing_nav.md` pasa a puntero. |
| 2026-05-12 | 1.4 | Eliminado `Spec/home_landing_nav.md`; navbar landing solo en este SDD **§12**. |

---

## 13. Home — Hero (UI del carrusel y contenido estático)

**Tipo:** decisión de producto / UI (frontend estático).  
**No** define contrato API; para stack y API ver `Spec/api_spec.md` y `architecture/architecture.md`.

### 13.1 Contexto

El bloque Hero de la home presenta marca + copy y una **cinta horizontal** (`HeroCarousel`) con **fotografía y vídeo** de marca en `public/hero-carousel/`, definida en `HERO_SLIDES` (`web/src/hero/slides.ts`). La cinta es el ancla visual inferior del hero; encima va el lockup de marca y el copy.

### 13.2 Decisión / contrato (implementación vigente)

| Aspecto | Regla |
|--------|-------|
| **Fuente de slides** | Arreglo `HERO_SLIDES` en `web/src/hero/slides.ts`. Assets bajo `/hero-carousel/` en **PNG** y/o **MP4** (`web/public/hero-carousel/`). |
| **Cantidad** | **10** ítems en `HERO_SLIDES` (sin ítem extra fuera del array; el bucle es solo duplicación de la lista). |
| **Ritmo editorial** | Mezclar **texturas**, **retratos / lifestyle** y **vídeos** para evitar bloques monótonos. **No** colocar dos tomas casi idénticas seguidas (p. ej. mismo encuadre amarillo/cielo y el primer fotograma de un vídeo parecido). Los **tres MP4** van **separados** por al menos dos fotos entre vídeo y vídeo. |
| **Tipo de slide** | Objeto con `src`, `alt` y opcional `media: 'video'`. Si es vídeo, `src` es la ruta del MP4. |
| **Secuencia de cinta (`baseTrack`)** | `[...HERO_SLIDES]` (misma secuencia que el arreglo fuente). |
| **Bucle seamless** | La pista renderiza `[...baseTrack, ...baseTrack]` (duplicación 1:1). Animación solo `transform: translate3d` de `0` a `-50%` del ancho de la pista, `linear` e `infinite`, sin scroll ni snapping. |
| **Velocidad** | `--hero-speed: 14s` en `[data-feature='home-hero-carousel']` (`heroCarousel.css`). |
| **Patrones de marco (tiles)** | **A:** `rounded-tl-[80px]`, `rounded-br-[80px]` (otras esquinas 0). **B:** `rounded-tr-[80px]`, `rounded-bl-[80px]` (otras 0). **Regla:** índice **par** (0-based) en la lista renderizada → patrón **A**; **impar** → **B**. |
| **Interacción** | Cinta a **velocidad fija** (sin ralentización por hover). |
| **Viewport del carrusel** | Clase **`carousel-container`** en el nodo con `data-feature="home-hero-carousel"`: `overflow: hidden` + **`mask-image`** / **`-webkit-mask-image`** con `linear-gradient(to right, transparent 0%, black var(--hero-carousel-mask-edge), black calc(100% - var(--hero-carousel-mask-edge)), transparent 100%)` (desvanecido lateral sutil, sin overlays ni blur sobre la cinta). Variable por defecto `--hero-carousel-mask-edge: 7%` (ajustable 6–10%). |
| **Táctil / scroll** | `touch-action: pan-y pinch-zoom`, `scroll-snap-type: none`, `overscroll-behavior-x: none` en el contenedor del carrusel. |
| **Marco del tile** | Borde `border-[#e5e4e7]`, fondo `#fafafa`, sin sombra de caja (`box-shadow: none`), `overflow-hidden`, media `object-cover` a tamaño completo del tile. |
| **Tamaño de tile** | Altura fija `500px` (`h-[500px]`); ancho fijo **`180px`** (`w-[180px]`), `shrink-0`, `gap-2` entre ítems. |
| **Imagen** | `loading="eager"`, `fetchPriority="high"`, `decoding="async"`, `draggable={false}`. |
| **Vídeo** | `<video>` con `autoPlay`, `muted`, `loop`, `playsInline`, `object-cover`, mismo marco que la foto; sin sonido en autoplay. |
| **Accesibilidad** | Contenedor con `role="region"` y `aria-label="Carrusel de fotos y vídeos de Canela Vibes"`. |

### 13.3 Impacto

- **Frontend:** `web/src/hero/HomeHero.tsx`, `web/src/hero/HeroCarousel.tsx`, `web/src/hero/slides.ts`, `web/src/hero/types.ts`, `web/src/hero/heroCarousel.css`.  
- **Capa global inferior** (niebla sobre el viewport): `web/src/index.css` (`.viewport-bottom-atmosphere`) y nodo en `web/src/App.tsx` — documentada en `architecture/system-design.md` §7.  
- **Features/tasks:** `Features/home-hero.md`, `tasks/task-home-hero.md` deben citar **§13** cuando se cambie el carrusel.

### 13.4 Historial de cambios (spec del hero)

| Fecha | Cambio |
|-------|--------|
| 2026-04-23 | Creación del spec tras persistir en código el ítem extra «Detalle» (patrón B) y documentar patrón A/B, marcos y dimensiones de tiles. |
| 2026-04-23 | Cinta seamless documentada (`baseTrack` duplicado + `translate3d`), sin snapping, hover premium (playback rate / pause) y ajustes táctiles. |
| 2026-04-23 | Ampliación de `HERO_SLIDES` con más ítems al final; spec alineado a `baseTrack = [...HERO_SLIDES]` y regla A/B por índice para cualquier longitud. |
| 2026-04-23 | Assets de marca en `public/hero-carousel/`; orden M–T intercalado; sin hover en la cinta. |
| 2026-04-23 | Ancho de tile del carrusel unificado a `180px`. |
| 2026-04-23 | Tres ítems duplicados sustituidos por MP4 (muted, loop) en `/hero-carousel/`. |
| 2026-04-23 | Vídeos repartidos en la tira (fotos entre cada uno) para evitar agrupación visual. |
| 2026-04-23 | Orden ajustado para no colisionar escenas parecidas (p. ej. detalle amarillo / cielo y vídeo de movimiento). |
| 2026-04-23 | Retirada foto editorial `slide-01-model-editorial` del carrusel. |
| 2026-04-23 | **Sincronización SDD:** spec reescrito para reflejar 10 slides, máscara en `carousel-container`, 14s, fotos+vídeos, sin ítem «Detalle» extra, `aria-label` actualizado. |
| 2026-05-04 | Texto incorporado a este SDD como §13; archivo `Spec/home_hero_ui.md` pasa a puntero. |
| 2026-05-12 | Eliminado `Spec/home_hero_ui.md`; contrato del hero solo en este SDD **§13**. |

---

## 14. Tienda — listado de catálogo y filtros

**Tipo:** contrato de producto + datos + URL (SPA) + alineación API.  
**Ruta canónica de listado:** `/tienda` (coherente con **§12** y `Features/home-navbar.md`).  
**Feature de comportamiento:** `Features/tienda-catalogo-filtros.md`.

### 14.1 Contexto

Los compradores deben poder **explorar el catálogo** en una vista dedicada (tienda) con **listado en rejilla** y **filtros** que reduzcan el conjunto visible sin perder trazabilidad (URL compartible, recarga, atrás del navegador). Los enlaces desde la home (`Features/home-categorias-productos.md`) ya apuntan provisionalmente a `/tienda?categoria=<slug>`; este apartado fija **nombres de parámetros**, **semántica de combinación** y **requisitos de datos** para categoría, rango de precio y material.

### 14.2 Decisión / contrato

#### 14.2.1 Filtros soportados (MVP de especificación)

| Filtro | Parámetro(es) de query | Tipo | Semántica |
|--------|-------------------------|------|------------|
| **Categoría** | `categoria` | string (slug) | Una categoría activa por vez en MVP; valor vacío o ausente = “todas las categorías”. Slugs alineados a los de la home cuando aplique (`tops-y-sacos`, `vestidos`, `accesorios`, `vestidos-de-bano`, `coleccion-temporada`, etc.); lista canónica la define el backend / seed. |
| **Precio (rango)** | `precio_min`, `precio_max` | número decimal | Límites en **unidad monetaria del storefront** (p. ej. MXN), **inclusive** en ambos extremos cuando ambos están presentes. Si solo `precio_min`: desde ese valor en adelante. Si solo `precio_max`: hasta ese valor. Si ambos omitidos: sin filtro de precio. **Validación:** `precio_min <= precio_max` cuando ambos existen; si no cumple, el cliente puede corregir intercambiando o ignorar el filtro inválido documentando el criterio en OpenAPI. |
| **Material** | `material` | string (slug), **repetible** | Un producto puede tener varios materiales en ficha; en URL, **varios valores** = repetir el parámetro: `?material=algodon&material=hilo-mezcla`. Semántica: **OR** dentro del eje material (el producto coincide si tiene **al menos uno** de los materiales indicados). Sin `material`: no filtrar por material. |
| **Búsqueda por texto** | `q` | string (opcional) | Coincidencia por **nombre** (y opcionalmente descripción corta) del producto, normalizada en servidor; **AND** con el resto de filtros. Si está vacío o ausente, no aplica. **MVP:** puede implementarse solo en cliente sobre el page actual hasta existir endpoint; al formalizar API, documentar en OpenAPI. |

**Combinación entre ejes:** **AND** entre categoría, rango de precio, texto `q` (si aplica) y conjunto de materiales (el producto debe cumplir categoría —si aplica— **y** rango de precio **y** la condición OR de materiales si hay alguno seleccionado).

#### 14.2.2 Listado y orden por defecto

- **Vista:** rejilla de **tarjetas de producto** con, como mínimo: **imagen principal**, **nombre**, **precio** (formato local), enlace a **ficha** (`/producto/<slug>` o ruta acordada en OpenAPI cuando exista). Detalle de layout (cabecera de tienda, barra de búsqueda, carril de recomendaciones) en **`Features/tienda-catalogo-filtros.md`** — sin contradecir filtros ni URL aquí definidos.
- **Bloque “Recomendaciones para ti”:** carril horizontal de productos (misma tarjeta resumida que el grid), **debajo** del listado principal + paginación o en posición acordada en el feature; datos vía lista estática MVP, endpoint dedicado o mismos ítems con criterio editorial — **no** obligatorio para el contrato de query del listado principal; no añade parámetros de URL salvo decisión explícita posterior.
- **Orden por defecto (MVP):** `relevancia` o `created_at desc` — **TODO producto:** cerrar con negocio antes de implementar API; hasta entonces el contrato OpenAPI debe nombrar el campo de orden explícito.
- **Paginación (recomendada desde primera implementación API):** `page` (entero ≥ 1), `limit` (entero, p. ej. default 24, máximo acotado en servidor). Los filtros deben **persistir** al cambiar de página.

#### 14.2.3 Respuesta API (orientación; envelope en `Spec/api_spec.md`)

- Listado paginado: cuerpo en `data` con **ítems** (array de productos resumidos), **total** o **hasMore**, y metadatos opcionales (`minPrice`, `maxPrice` del conjunto filtrado) para alimentar UI de rango.
- **Facetas opcionales (post-MVP o misma entrega si se prioriza):** endpoint o bloque en respuesta con **conteos por categoría/material** bajo el filtro actual (evita mostrar opciones con 0 resultados salvo decisión UX de “grisado”).
- Errores: envelope `success: false` según `Spec/api_spec.md`; `422` para parámetros fuera de rango o slugs inexistentes según política acordada en OpenAPI.

#### 14.2.4 Modelo de datos (conceptual; Prisma en repo)

- **Producto:** además de lo ya listado en **§6.1**, incluir **`precio`** (número, moneda del sitio), **`slug`**, relación **N:M o 1:N** con **categorías** según reglas de negocio (un ítem solo en una categoría primaria vs varias — **TODO negocio** si hoy no está decidido).
- **Material:** entidad o tabla pivote **Material** (`id`, `slug`, `nombre visible`) asociada a producto en **N:M**.
- **Categoría:** `slug`, `nombre`, `orden`, `activa` — ya alineado conceptualmente con **§6.1**.

*(El detalle de tablas vive en migraciones Prisma; este apartado no sustituye el schema final.)*

### 14.3 Reglas

1. **Fuente de verdad de slugs:** backend (seed + validación); el frontend no inventa slugs que no vengan de API o de contrato versionado.
2. **URL es estado:** al cambiar filtros o **búsqueda** (`q`), actualizar la query string (y viceversa) para que copiar URL reproduzca el mismo listado (salvo cambio de catálogo entre tanto).
3. **Accesibilidad:** controles de filtro con etiquetas visibles y asociación `label`/`aria`; anunciar cambios de resultado (región viva o recuento en encabezado) según criterios del feature.
4. **SEO:** página base `/tienda` indexable; combinaciones muy largas de query pueden usar `noindex` según estrategia de producto — **TODO** si marca requiere indexación de filtros.
5. **Consistencia con `Spec/api_spec.md`:** todo endpoint nuevo documentado en OpenAPI con DTOs y códigos HTTP.

### 14.4 Impacto

| Área | Impacto |
|------|---------|
| `web/` | Ruta `/tienda`: cabecera de tienda, búsqueda (`q`), panel de filtros, rejilla, paginación, carril recomendaciones; sync `searchParams` con §14. |
| Backend | Endpoints de listado + filtros; posible endpoint de metadatos (facetas, min/max precio). |
| `Features/home-categorias-productos.md` | Slugs de `categoria` deben coincidir con **§14.2** al salir de MVP estático. |
| OpenAPI | Nuevas operaciones o query params documentados. |

### 14.5 Cambios (historial de este apartado)

| Fecha | Versión | Motivo |
|-------|---------|--------|
| 2026-05-12 | 1.0 | Creación en archivo autónomo `Spec/tienda_catalogo.md`: filtros categoría, precio_min/max, material (OR); combinación AND entre ejes; paginación. |
| 2026-05-12 | 1.1 | Texto incorporado a este SDD como **§14**; archivo `Spec/tienda_catalogo.md` eliminado. |
| 2026-05-12 | 1.2 | §14.2: `q` opcional; bloque recomendaciones; alineación con `Features/tienda-catalogo-filtros.md` (referente UI). |
