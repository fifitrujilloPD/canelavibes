# Tarea: Home — Colección de temporada (bloque editorial)

**Estado:** `done` (implementado 2026-04-23).

**Tipo:** implementación frontend (React + TypeScript), bloque presentacional (MVP estático).

**Comportamiento del agente:** `agents/experto-diseno.md` + `agents/experto-desarrollo-fullstack.md` — UI según `Features/home-coleccion-temporada.md` y `architecture/system-design.md`; sin endpoints nuevos en MVP.

---

## Referencias (orden SDD)

| Prioridad | Documento |
|-----------|-------------|
| 1 | [`Features/home-coleccion-temporada.md`](../Features/home-coleccion-temporada.md) |
| 2 | [`architecture/system-design.md`](../architecture/system-design.md) |
| 3 | [`Spec/produtc.md`](../Spec/produtc.md) §12 — ruta `/coleccion/temporada` |
| 4 | [`Spec/produtc.md`](../Spec/produtc.md) §7 — orden del bloque en home |
| 5 | [`Features/home-frase.md`](../Features/home-frase.md) / [`Features/home-categorias-productos.md`](../Features/home-categorias-productos.md) — paddings, convivencia `h2` / `h3` |

---

## Objetivo

Implementar en la **home**, **entre** `HomeFrase` y `HomeCategoriasProductos`, el **bloque editorial “Colección de temporada”**: titular (`h2`) + subtítulo, **dos CTAs pill** (Ver colección → `/coleccion/temporada`, Explorar tienda → `/tienda`) y **módulo visual** inferior (gradiente editorial suave, radios generosos, patrón decorativo opcional con `aria-hidden` y sin animación intrusiva bajo `prefers-reduced-motion`).

---

## Checklist técnico / funcional

- [x] Nuevo componente **`HomeColeccionTemporada`** (`web/src/coleccion-temporada/HomeColeccionTemporada.tsx`) + estilos `homeColeccionTemporada.css`.
- [x] **`HomePage.tsx`:** render **después** de `<HomeFrase />` y **antes** de `<HomeCategoriasProductos />`, dentro del mismo wrapper columnar que ya agrupa frase + categorías (paridad de `max-w` / `px` / `gap` con el feature §8).
- [x] **Copy MVP** según feature §4 (titular, subtítulo, etiquetas de CTA).
- [x] **Tipografía:** serif display en titular (`var(--font-serif)`); Geist en subtítulo y CTAs; colores `#2b2c36`, `#5a6271`, CTA primario `#1e1e1e` + texto blanco; secundario `#eef0f6` y borde `#d0d8e4` (tokens locales en CSS del bloque).
- [x] **CTAs:** `NavLink` de `react-router-dom`; layout **fila** desde `480px` (`gap` 12px / 16px en `sm+`), **columna** en móvil estrecho (`max-width: 20rem` centrado).
- [x] **Módulo visual:** ancho completo; `border-radius: 28px`; gradiente suave (melocotón / cian / violeta suaves + toque tierra) y capa de puntos decorativos estática; `aria-hidden="true"`; sin texto sobre el degradado.
- [x] **Accesibilidad:** un `h2` por bloque; `aria-labelledby` en `section`; grupo de acciones `aria-label="Acciones de colección"`; foco visible. Cards de categorías ya usan **`h3`** para nombres; el `h2` de sección categorías (“Descubre tu estilo…”) es distinto del bloque editorial — sin conflicto de un solo `h2` global.
- [x] **`prefers-reduced-motion`:** patrón decorativo solo ajusta opacidad estática (sin animaciones).
- [x] Criterios de aceptación del feature §8 alineados; tarea en `done`.

---

## Entregables

- `web/src/coleccion-temporada/HomeColeccionTemporada.tsx`
- `web/src/coleccion-temporada/homeColeccionTemporada.css`
- `web/src/pages/HomePage.tsx` — import y orden de secciones

---

## Riesgos / bloqueos

- **Rutas reales** de tienda → siguen provisionales en categorías; mismas rutas canónicas aquí.
- **Imagen de campaña:** no añadida en MVP; gradiente + puntos según feature.

---

## Frase de activación (para el agente en el chat)

> Actúa según `agents/experto-diseno.md` y `Features/home-coleccion-temporada.md`. Implementa el bloque editorial entre Frase y Categorías en `HomePage`; MVP estático; rutas `/coleccion/temporada` y `/tienda`; misma línea gráfica que hero/frase/categorías. No añadas copy ni rutas fuera del feature.
