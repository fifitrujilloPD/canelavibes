# Tarea: Home — Hero (layout + carrusel)

**Estado:** `done` (entrega alineada a spec/feature; última sincronización SDD 2026-04-23).

**Tipo:** implementación frontend (React + TypeScript).

**Referencias (orden SDD):**

- `Spec/produtc.md` §13 — contrato UI del carrusel (loop duplicado, máscara, patrones A/B, 180px, 14s, fotos+vídeos).
- `Spec/produtc.md` — contexto producto y UX home.
- `Features/home-hero.md` — comportamiento y criterios de aceptación.
- `architecture/system-design.md` — tipografía, tono, motion, capa atmósfera inferior.
- `agents/experto-desarrollo-fullstack.md` — calidad de código (TypeScript, sin lógica de negocio innecesaria).

**Nota:** no se usa Figma / MCP para esta entrega salvo revisión visual opcional.

---

## Objetivo

- Bloque hero con marca + copy y carrusel según `Features/home-hero.md` y `Spec/produtc.md` §13.
- Código en `web/src/hero/*` coherente con los documentos anteriores.

---

## Checklist técnico / funcional

- [x] Hero con `min-h-svh` y estructura copy + carrusel según feature.
- [x] Carrusel: bucle **duplicado 1:1** de `HERO_SLIDES` (sin ítem extra manual fuera del array).
- [x] Marcos, radios A/B, borde/fondo, **180px** de ancho de tile y máscara lateral en `.carousel-container` según `Spec/produtc.md` §13.
- [x] Hasta **tres vídeos** MP4 en la lista; separados por fotos; escenas muy parecidas no adyacentes.
- [x] `aria-label` de región incluye fotos y vídeos; media con `object-cover`.
- [x] `prefers-reduced-motion` contemplado en estilos del carrusel.
- [x] Velocidad de cinta **14s** (`--hero-speed`).
- [x] `Features/home-hero.md`, `Spec/produtc.md` §13, `tasks/task-home-hero.md` y UX en `Spec/produtc.md` alineados (SDD).

---

## Entregables

- Cambios en `web/src/hero/*` y `web/src/hero/heroCarousel.css` según feature/spec.
- Assets en `web/public/hero-carousel/` (PNG + MP4 según `slides.ts`).

---

## Riesgos / bloqueos

- **Assets:** MP4 pesados (p. ej. movimiento natural ~18 MB) pueden afectar LCP; valorar compresión o CDN.
- **Ritmo editorial:** al añadir slides, respetar `Spec/produtc.md` §13 (separación de vídeos y no duplicar escenas contiguas).
