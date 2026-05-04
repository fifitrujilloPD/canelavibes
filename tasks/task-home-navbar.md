# Tarea: Home — Navbar (landing)

**Estado:** `done` (implementado 2026-04-23).

**Tipo:** implementación frontend (React + TypeScript), navegación estática MVP.

**Comportamiento del agente:** `agents/experto-desarrollo-fullstack.md` + criterios de `Features/home-navbar.md`; contrato de rutas en `Spec/produtc.md` §12.

---

## Referencias (orden SDD)

| Prioridad | Documento |
|-----------|-----------|
| 1 | [`Spec/produtc.md`](../Spec/produtc.md) §12 |
| 2 | [`Features/home-navbar.md`](../Features/home-navbar.md) |
| 3 | [`architecture/system-design.md`](../architecture/system-design.md) |
| 4 | [`Features/home-hero.md`](../Features/home-hero.md) — lockup y compensación vertical con hero |
| 5 | [`Spec/produtc.md`](../Spec/produtc.md) — RF-11 |

---

## Objetivo

Implementar la **navbar de la landing** con módulos Home, Productos, Carrito y Contáctanos, **lockup textual centrado** (“Canela” + “vibes”) y rutas MVP del spec; integrarla en el layout de la app sin romper responsive ni accesibilidad.

---

## Checklist técnico / funcional

- [x] Componente `HomeNavbar` con `<nav aria-label="Navegación principal">`.
- [x] Barra **`position: fixed`**, `top: 0`, ancho completo, **`height: 80px`**, `rgba(255,255,255,0.7)` + **`backdrop-filter: blur(10px)`**, flex según `Spec/produtc.md` §12.2.4; tokens `--nav-*`; `prefers-reduced-transparency` sin blur intrusivo.
- [x] Enlaces: `/`, `/tienda`, `/carrito`, `/contacto` vía **React Router**; `aria-current="page"` con `NavLink`.
- [x] Lockup: serif bold + italic vibes, link a `/`, `aria-label` explícito de marca.
- [x] Ítems de menú **12px** + `var(--font-sans)`; compensación **≥ 80px** (`HomeHero` `pt-20`, stubs `pt-20`).
- [x] Vista 320px sin overflow horizontal; foco visible en `:focus-visible`.
- [x] Placeholders MVP: `/tienda`, `/carrito`, `/contacto` con `MvpStubPage`.
- [x] `Features/home-navbar.md` criterios marcados; esta tarea en `done`.

---

## Riesgos / bloqueos

- **Router:** si la app es single-page sin rutas aún, definir si los enlaces son `<a href>` con recarga completa a stubs o se introduce router mínimo (decisión fuera de alcance del solo spec; coordinar con siguiente task de routing).

---

## Historial

| Fecha | Nota |
|-------|------|
| 2026-04-23 | Creación de la tarea; estado `todo`. |
| 2026-04-23 | Implementación: `HomeNavbar`, `react-router-dom`, stubs, checklist cerrado. |
