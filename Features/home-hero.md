# Feature: Home — Hero

**Nota (2026):** la implementación se guía por `architecture/system-design.md`, por esta feature y por **`Spec/produtc.md` §13** (contrato de UI del carrusel). **No** se requiere MCP de Figma ni paridad píxel a archivos de diseño hasta nuevo aviso.

## Objetivo

Bloque **Hero** de la home: marca + copy y **cinta horizontal** de fotos y vídeos con aire editorial; **responsive** y accesible según criterios siguientes.

**Convivencia:** si existe **navbar fija/sticky** encima del hero (`Features/home-navbar.md`), el hero debe compensar la altura de la barra (p. ej. `padding-top`) para que el título y la cinta no queden tapados.

## Alcance / fuera de alcance

- **En alcance:** layout actual del header hero, carrusel con loop seamless, marcos A/B, máscara lateral en el contenedor del carrusel, `prefers-reduced-motion` en CSS del carrusel, assets estáticos en `public/hero-carousel/`.
- **Fuera de alcance (MVP documental):** CMS para slides; sustitución de binarios sigue siendo cambio en `HERO_SLIDES` + `public/hero-carousel/`.

## Estructura

| Zona | Contenido |
|------|------------|
| **Superior (centro)** | Nombre de marca **Canela Vibes** (display serif + acento en “vibes” según system design), y **descripción** en Geist: *Somos una marca colombiana estilo boutique dedicada a crear entre hilos y color.* |
| **Inferior (ancho completo)** | **Carrusel** en tiles verticales (**180px** × **500px**): fotos PNG y hasta **tres vídeos** MP4 en bucle, con desvanecido lateral (`mask-image`) en el viewport del carrusel. |

## Diseño (system design + spec UI)

- Fondo claro, texto carbón / gris de referencia (`#2b2c36` / `#3b3c48`).
- Tipografías: **serif** (Fraunces como stand-in de Editor’s Note) para título; **Geist** para cuerpo.
- **Tiles del carrusel:** borde `#e5e4e7`, fondo `#fafafa`, sin sombra; **radios asimétricos 80px** en patrón **A** o **B** alternado según índice 0-based en `HERO_SLIDES` (ver `Spec/produtc.md` §13).
- **Cinta:** duración **14s** por ciclo completo del marquee, easing **linear**; sin hover que altere la velocidad.
- `prefers-reduced-motion`: la animación `translate` de la cinta se desactiva (cinta estática).

## Comportamiento

- **Primer “fold”:** el hero (`header` de home) ocupa al menos el alto de un viewport (`min-h-svh`); en `lg` puede usar `lg:h-screen` según implementación.
- **Layout:** columna principal (copy arriba, cinta abajo) con espacio vertical entre bloques (`justify-between` en el contenedor interno).
- **Carrusel:**
  - Lista única **`HERO_SLIDES`** (actualmente **10** entradas): mezcla de PNG y entradas con `media: 'video'` (MP4).
  - **Bucle:** la pista duplica el arreglo (`[...HERO_SLIDES, ...HERO_SLIDES]`) y anima `translateX` de `0` a `-50%` para reinicio imperceptible (**no** hay un `<li>` adicional fuera del array).
  - **Editorial:** evitar tomas casi duplicadas adyacentes; mantener vídeos separados por varias fotos (ver spec).
  - **Región** con `aria-label` que mencione fotos **y vídeos**.

## Criterios de aceptación

- [ ] El hero muestra título, copy y carrusel según la tabla de estructura.
- [ ] La pista duplica exactamente `HERO_SLIDES` y anima según `Spec/produtc.md` §13 (14s, linear, seamless).
- [ ] Marcos, colores de borde/fondo y radios A/B coinciden con el spec UI; ancho de tile **180px**.
- [ ] Fotos: `object-fit: cover` y atributos de carga del spec; vídeos: muted, loop, playsInline, cover.
- [ ] El contenedor del carrusel aplica `mask-image` horizontal (fade lateral) sin overlays adicionales.
- [ ] `prefers-reduced-motion` desactiva la animación de cinta.
- [ ] Ningún cambio de carrusel sin actualizar `Spec/produtc.md` §13 y esta feature.

## Dependencias de datos/API

Ninguna: contenido estático en frontend (`slides.ts` + archivos en `public/hero-carousel/`).

## Archivos de implementación (web)

- `web/src/hero/HomeHero.tsx`, `web/src/hero/HeroCarousel.tsx`, `web/src/hero/slides.ts`, `web/src/hero/types.ts`, `web/src/hero/heroCarousel.css`.

## Referencias

- `Spec/produtc.md` §13  
- `architecture/system-design.md`  
- `tasks/task-home-hero.md`
