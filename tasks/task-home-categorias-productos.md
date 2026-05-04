# Tarea: Home — Categorías de productos (bloque cards)

**Estado:** `done` (implementado 2026-04-23).

**Tipo:** implementación frontend (React + TypeScript), bloque presentacional (MVP estático).

**Comportamiento del agente:** `agents/experto-diseno.md` + `agents/experto-desarrollo-fullstack.md` — UI según `Features/home-categorias-productos.md` y `architecture/system-design.md`; sin endpoints nuevos en MVP.

---

## Referencias (orden SDD)

| Prioridad | Documento |
|-----------|-------------|
| 1 | [`Features/home-categorias-productos.md`](../Features/home-categorias-productos.md) |
| 2 | [`architecture/system-design.md`](../architecture/system-design.md) |
| 3 | Referencia visual: [`docs/references/home-categorias-cards-ref.png`](../docs/references/home-categorias-cards-ref.png) |
| 4 | `Features/home-hero.md` / `Features/home-frase.md` — continuidad de paddings y tono |
| 5 | `Spec/produtc.md` — contexto catálogo (enlaces finales a validar) |

---

## Objetivo

Implementar en la **home**, **debajo de `HomeFrase`**, el bloque de **categorías de productos** descrito en el feature: **1 card destacada** (“Colección de temporada”) + **4 cards** (Tops y sacos, Vestidos, Accesorios, Vestidos de baño), cada una con **nombre + “Ver todos”**, layout y estilo alineados a la referencia PNG y al system design.

---

## Checklist técnico / funcional

- [x] Nuevo componente montado en `App.tsx` **inmediatamente después** de `<HomeFrase />`, mismo contenedor `main` / paddings coherentes (`px-8`, `gap-12` entre frase y categorías).
- [x] **Datos:** `web/src/categorias/categoriasData.ts` — cinco entradas estáticas (`href` provisional `/tienda?categoria=…`, TODO en código).
- [x] **Card destacada:** mayor tipografía + ancho flexible + pastilla “Temporada”; imagen con zoom hover.
- [x] **Cuatro categorías:** grid 2×2 en `lg` a la derecha de la destacada; `sm` 2 columnas en móvil ancho medio.
- [x] **Tipografía:** serif (`var(--font-serif)`) en nombres; sans en “Ver todos” + icono flecha en acento `#2a4d3f`.
- [x] **Imágenes:** reutilización temporal de PNG en `/hero-carousel/`; `alt` vacío (nombre visible); `object-cover`; zoom **1.06** vía `homeCategoriasProductos.css`.
- [x] **`prefers-reduced-motion`:** zoom desactivado en CSS.
- [x] `Features/home-categorias-productos.md` criterios marcados; esta tarea en `done`.

---

## Entregables

- `web/src/categorias/HomeCategoriasProductos.tsx`, `categoriasData.ts`, `homeCategoriasProductos.css`
- `App.tsx` — import y render

---

## Riesgos / bloqueos

- **Rutas reales** de tienda → TODO hasta OpenAPI/router.
- Sustituir imágenes por arte por categoría cuando exista dirección de arte.

---

## Frase de activación (para el agente en el chat)

> Actúa según `agents/experto-diseno.md` y `Features/home-categorias-productos.md`. Implementa el bloque de categorías debajo de Frase; MVP estático; misma línea gráfica que hero/frase. Revisa `docs/references/home-categorias-cards-ref.png` para jerarquía. No añadas copy fuera del feature.
