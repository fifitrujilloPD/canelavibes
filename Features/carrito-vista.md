# Feature: Vista de carrito (`/carrito`)

**Ruta:** **`/carrito`**.  
**Contrato de producto y reglas:** `Spec/produtc.md` **§16** (vacío + CTA tienda, listado, cantidades, subtotales, **cupón de descuento**, total, **Pagar**).  
**Contexto requisitos:** `Spec/produtc.md` §3.2 (**RF-04**, **RF-05** puerta de pago).  
**Navegación:** `Spec/produtc.md` **§12** + `Features/home-navbar.md` (icono carrito → `/carrito`).  
**System design:** `architecture/system-design.md` §6 (CTA primario, inputs, tipografía Geist / totales).

**Referencia visual (composición y jerarquía, no marca ni copy de terceros):** `docs/references/carrito-vista-ui-ref.png` — inspiración en **listado de líneas** + **columna de resumen** (cupón, desglose de importes, CTA ancho). La implementación usa **tokens Canelavibes** (`--nav-*`, `--t-*`, serif solo donde el system design lo indique para titulares) y **texto en español**; **no** reproducir pasos “Shipping / Payment” del mock, **naranja** de CTA ajenos, propinas, envío ni créditos salvo que un spec futuro amplíe **RF-05**. Mapeo obligatorio: **§4** de este feature.

---

## 1. Objetivo

Ofrecer una **vista dedicada** donde el usuario revise el **carrito de compra**: si está **vacío**, mensaje claro y **CTA a `/tienda`**; si hay **productos**, **listado por línea** (producto, precio unitario, **cantidad**, subtotal), bloque para **introducir y aplicar un cupón de descuento**, **desglose** (subtotal ítems, descuento si aplica, **total a pagar** en esta vista) y **botón primario «Pagar»** hacia checkout (**RF-05**).

---

## 2. Alcance / fuera de alcance

| En alcance (MVP del feature) | Fuera de alcance (salvo nuevo spec) |
|------------------------------|--------------------------------------|
| Estados **vacío** vs **con líneas** según §16 | Checkout completo (envío, pasarela, confirmación **RF-05**–**RF-06**) salvo enlace o stub acordado |
| CTA vacío → **`/tienda`** (“Ir a comprar” o copy equivalente aprobado) | Propinas, créditos de tienda, múltiples cupones sin decisión en OpenAPI |
| Listado: miniatura opcional, nombre, enlace **`/producto/<slug>`**, precio unitario, cantidad, subtotal | Multi-moneda, B2B, listas de deseos |
| **Cupón:** campo código + **Aplicar**; estados aplicado / error; **Quitar cupón**; un cupón activo en MVP (**§16.3**) | Validación definitiva solo en cliente sin criterio de servidor documentado |
| Controles **cantidad** y **eliminar** línea | Reserva de stock en servidor en MVP cliente |
| **Subtotal ítems**, línea **Descuento** (si cupón), **Total** (`max(0, subtotal − descuento)`) | Envío e impuestos en esta vista (van a **RF-05** salvo ampliación explícita de §16) |
| **Pagar** CTA primario (stub / deshabilitado — criterio en tarea) | Barra de pasos “Carrito — Envío — Pago” (post-MVP o mismo entregable si se crea task dedicada) |

---

## 3. Flujos principales

1. Usuario abre **`/carrito`** desde la navbar.  
2. **Sin líneas:** mensaje vacío + CTA a **`/tienda`**.  
3. **Con líneas:** ve listado; puede cambiar cantidades o eliminar.  
4. Usuario introduce un **código de cupón** y pulsa **Aplicar** → si válido (mock o API), se muestra descuento y el **total** se actualiza; si inválido, mensaje de error sin vaciar el carrito.  
5. Usuario puede **Quitar cupón** → total vuelve al subtotal de ítems.  
6. Al eliminar la última línea → estado vacío (paso 2); **cupón se limpia** (criterio alineado a §16.3).  
7. Usuario pulsa **Pagar** → **MVP:** el botón se renderiza **deshabilitado** con etiqueta «Pagar · Próximamente» y nota explicativa, hasta que exista el checkout real (**RF-05**); el carril secundario **Seguir comprando** lleva a `/tienda`.

---

## 4. Mapeo referente → Canelavibes (`architecture/system-design.md`)

| Zona del referente | Regla Canelavibes |
|--------------------|-------------------|
| Pasos “Cart — Shipping — Payment” | **No** en MVP de este feature; la shell sigue **§12**; checkout global en **RF-05**. |
| Título “My Cart” | **`h1`** en **Editor’s Note** o escala display §1.1 system design; copy en **español** (p. ej. “Tu carrito”). |
| Card blanca listado + sombra fuerte | Superficie **blanca / off-white**, borde **`--t-line` o `--nav-line`**, sombra **sutil** como tarjetas tienda (**§6**), sin “drop shadow” pesado de marketplace. |
| Filas producto (thumb, nombre, marca, color/talla, precio tachado, % OFF) | **Miniatura** cuadrada `object-cover`; **nombre** Geist semibold + enlace ficha; **categoría** opcional Geist muted; **sin** precio tachado ni % OFF **salvo** que existan datos reales de promoción en API (**TODO**). |
| Stepper cantidad (botones negros) | Controles **Geist**, bordes `--nav-line`, estado primario alineado a **§6** (no copiar contraste del mock si rompe tokens). |
| “Remove” | Texto botón o enlace **Geist**, color muted / ink; foco visible. |
| Columna “Coupons” | Bloque **Cupón**: `label` + `input` + botón **Aplicar** (secundario o primario según densidad §6); mensaje de error **accesible** (`role="alert"` o asociado a campo). |
| “Your Order” subtotal / delivery / tip / tax | **MVP:** solo **Subtotal (ítems)**, **Descuento (cupón)** si aplica, **Total**; líneas de envío/impuestos **fuera** hasta **RF-05**. |
| CTA naranja “PROCEED TO CHECKOUT” | CTA **Pagar** = **primario** Canelavibes (**`--nav-ink`** / pill §6), texto español “Pagar” o “Continuar al pago”; ancho destacado en columna de resumen. |

---

## 5. Criterios de aceptación

1. **Dado** carrito sin líneas, **cuando** se carga `/carrito`, **entonces** estado vacío + CTA a **`/tienda`**.  
2. **Dado** al menos una línea, **cuando** se carga la vista, **entonces** listado con precio unitario, cantidad ≥ 1 y subtotal por línea.  
3. **Dado** varias líneas, **cuando** no hay cupón, **entonces** el **total** coincide con la suma de subtotales de línea.  
4. **Dado** un código de cupón **válido** (según reglas MVP en tarea), **cuando** el usuario pulsa **Aplicar**, **entonces** se muestra el descuento y el **total** es `max(0, subtotal − descuento)`.  
5. **Dado** un código **inválido**, **cuando** el usuario pulsa **Aplicar**, **entonces** mensaje de error claro y el total **no** cambia incorrectamente.  
6. **Dado** un cupón aplicado, **cuando** el usuario pulsa **Quitar cupón** (o equivalente), **entonces** el descuento desaparece y el total vuelve al subtotal de ítems.  
7. **Dado** la última línea eliminada, **cuando** el carrito queda vacío, **entonces** estado vacío y **sin** cupón persistido.  
8. **Dado** al menos una línea, **cuando** se muestra la vista, **entonces** existe CTA primario **Pagar** (criterio habilitado/stub según tarea).  
9. **Accesibilidad:** `h1`, `label` en campo cupón, foco visible en todos los controles.

---

## 6. Dependencias de datos / API

| Fuente | Uso en MVP |
|--------|------------|
| Estado global (`CarritoContext` o equivalente) | Líneas, cantidades, eliminar, agregar, **cupón aplicado**, **monto descuento**, **totales** |
| Catálogo | Datos por línea ya al añadir (**§14** / **§15**) |
| API cupón (futuro) | `POST` validar cupón, reglas de vigencia — **TODO OpenAPI** |

---

## 7. Responsive (mobile-first)

| Breakpoint | Layout |
|------------|--------|
| < 480px | Listado: miniatura **72px** + info en fila superior; **stepper** y **subtotal + eliminar** en una segunda fila (cada uno en su columna del grid, sin solapamientos). Cupón: input y botón **Aplicar** pueden **wrap** si no caben (`flex-wrap: wrap`). |
| 480–719px | Igual al anterior, miniatura crece a **88px**; columnas con más aire (`padding: 16px`). |
| 720–959px | Listado en una sola fila: `media · info · stepper · subtotal`; columna de resumen apilada debajo del listado. |
| ≥ 960px | Grid 2 columnas (listado + resumen **360px**); el resumen es **sticky** debajo de la navbar (`top: calc(80px + 24px)`). |
| ≥ 1024px | Mantiene el grid; ajustes de tipografía vía `clamp` ya definidos en system design §1.1. |

- `prefers-reduced-motion`: el CTA «Pagar», el botón **Aplicar** y el CTA del estado vacío anulan `transform` y mantienen solo cambio de color.
- En todos los anchos el CTA principal alcanza al menos **44–52px** de altura efectiva para tap target accesible.

---

## 8. Referencias cruzadas

- `web/src/carrito/CarritoContext.tsx` — extendido según §16 (cupón, totales, mutaciones de línea).  
- `web/src/pages/CarritoPage.tsx` + `web/src/carrito/carrito.css` — implementación visual.  
- `App.tsx` — `/carrito` monta `CarritoPage` (stub eliminado).
