# Feature: Tienda — ficha de detalle de producto

**Ruta:** **`/producto/<slug>`**.  
**Contrato de producto y datos:** `Spec/produtc.md` **§15** (migas, galería máx. 4, características, carrito, recomendados).  
**Vista de carrito (revisión antes de pagar):** `Spec/produtc.md` **§16** + `Features/carrito-vista.md`.  
**Catálogo relacionado:** `Spec/produtc.md` **§14** + `Features/tienda-catalogo-filtros.md` (tarjetas, enlaces a ficha).  
**Contexto requisitos:** `Spec/produtc.md` §3.1 (**RF-03**), §6.1, §7.  
**System design (obligatorio):** `architecture/system-design.md` — tipografía, color, botones, espacio negativo y coherencia con **tarjetas de catálogo**.

**Referencia visual (composición y jerarquía, no marca ni copy de terceros):** `docs/references/tienda-producto-detalle-ui-ref.png` — inspiración en **migas** bajo la barra global, **dos columnas** (galería + panel de compra), **imagen principal** con **miniaturas** en fila, **precio destacado** y **CTA ancho** tipo primario. La implementación usa **tokens Canelavibes** (`--nav-*`, serif display donde aplique §1 system design) y **texto en español**; no reproducir cabecera de marketplace del mock (búsqueda central, menú “Women/Men…”, logo ajeno) salvo que un spec futuro amplíe la shell global (**§12** sigue siendo la navbar canónica).

---

## 1. Objetivo

Mostrar la **vista de detalle** de cada producto con **hasta cuatro fotos**, **bloque de características** (nombre, precio, descripción, materiales, cuidados y tallas/medidas cuando existan datos, disponibilidad), **migas de pan** para orientación, **añadir al carrito** como acción principal de compra, y al **pie de la página** una sección **«Recomendados para ti»** con otros productos para fomentar el descubrimiento.

---

## 2. Alcance / fuera de alcance

| En alcance (MVP del feature) | Fuera de alcance (salvo nuevo spec) |
|------------------------------|--------------------------------------|
| Migas: Inicio → Tienda → nombre del producto (último nivel no enlace) | Checkout desde ficha sin revisar carrito |
| **Composición** (columnas, galería + panel, CTA ancho) alineada a `docs/references/tienda-producto-detalle-ui-ref.png` vía **§4** (mapeo a system design) | Copiar cabecera del mock (búsqueda top, mega menú, logo ajeno) |
| Galería principal + hasta **3 miniaturas / puntos** adicionales si hay 2–4 fotos (patrón a definir en implementación: thumbnails vs carrusel) | Zoom comercial tipo lente / 360° |
| Máximo **4** assets de imagen visibles; orden según API o datos estáticos ordenados | Más de 4 imágenes visibles sin cambiar §15 |
| Panel de **características** según §15.2.3 (omitir subsecciones sin dato) | Reseñas de terceros sin modelo en API |
| CTA **Añadir al carrito** integrado con estado global de carrito | Wishlist, compartir en redes (salvo CTA mínima acordada aparte) |
| Bloque **«Recomendados para ti»** bajo todo el contenido principal, excluyendo el producto actual | Motor ML de recomendación |
| Responsive móvil / tablet / desktop | Backoffice de edición de ficha |

---

## 3. Flujos principales

1. Usuario llega desde `/tienda` (u otra entrada) a `/producto/<slug>` → ve migas, galería, datos y CTA.  
2. Usuario recorre fotos (si hay más de una) → la imagen principal cambia sin perder contexto; teclado y foco accesibles.  
3. Usuario lee características y precio → decide comprar.  
4. Usuario pulsa **Añadir al carrito** → el ítem se añade (cantidad MVP = 1 por defecto); feedback no intrusivo (p. ej. toast o actualización de badge navbar según patrón ya usado en sitio).  
5. Usuario hace scroll al final → ve **Recomendados para ti** → navega a otra ficha o vuelve a tienda vía migas.

---

## 4. Mapeo referente → Canelavibes (`architecture/system-design.md`)

| Zona del referente | Regla Canelavibes |
|--------------------|-------------------|
| **Header** del mock (logo genérico, búsqueda global, mega menú) | **Fuera de alcance** para esta ficha: el sitio usa **`Spec/produtc.md` §12** + `Features/home-navbar.md`. La página de producto respeta **offset** y shell existente. |
| **Migas** (`Categoría > … > Producto`) | **Geist**, separadores claros; ruta mínima **Inicio → Tienda → nombre** (**§15**). Sin forzar categoría intermedia hasta que el dato venga de API de forma estable. |
| **Columna izquierda — foto grande** | Fondo **off-white / `#fafafa`** o token de superficie suave; imagen **dominante**, `object-cover`, **sin** rotación de tile (catálogo y ficha: alineación predecible, system design §4). |
| **Miniaturas en fila** | Hasta **4** thumbs visibles (**§15**); borde o anillo **1px** `--nav-line` / ink en selección; foco teclado visible. **No** replicar control “+N más”: el storefront no muestra más de cuatro fotos en MVP. |
| **Columna derecha — marca + SKU** | Si hay SKU en datos, **Geist** caption discreto; si no hay dato, omitir. **No** logo de marca tercera. |
| **Título producto** | **Editor’s Note** en `h1` (o display según escala §1.1 system design) + cuerpo secundario en **Geist**. |
| **Estrellas y “N reviews”** | **No** en MVP (sin modelo de reseñas); no placeholders numéricos (**alineado a** `Features/tienda-catalogo-filtros.md`). |
| **Precio** | **Geist** semibold/medium, formato monetario igual que `/tienda`. |
| **Color / talla en cuadrícula** | **Solo si** existen datos reales en modelo/API; chips o botones **Geist**, estado seleccionado con superficie `--nav-surface` + borde `--nav-line` o relleno primario según tokens §6. Si no hay variantes, no mostrar filas vacías. |
| **“Size guide”** | Enlace secundario **solo** si hay URL o modal definidos; si no, omitir (**TODO** contenido). |
| **CTA “Add to cart” + favoritos** | CTA primario: **Geist** semibold, **pill / radio alto**, color **`--nav-ink`** u omólogo `--color-primary` §6; icono carrito opcional si no rompe a11y. **Favoritos:** fuera de alcance MVP salvo nuevo spec. |
| **Envío “Free delivery…”** | Texto legal / envíos: **solo** copy aprobado o datos de política; si no existe, **omitir** o enlace a página futura de envíos (**TODO** negocio). |
| **Espaciado y radios** | Mucho **espacio negativo** §4 system design; radios altos en botones e inputs coherentes con tienda. |
| **Motion** | Transiciones **150–250ms** §7; respetar **`prefers-reduced-motion`**. |

---

## 5. Layout sugerido

1. **Migas de pan** — fila superior del contenido, Geist, separadores claros.  
2. **Cuerpo principal (`lg+`):** dos columnas habituales: **izquierda** galería (sticky opcional en desktop); **derecha** nombre (`h1` o equivalente semántico), precio, disponibilidad, lista de características, CTA carrito.  
3. **`md` / móvil:** apilado vertical: migas → galería → panel de compra/características.  
4. **Recomendados para ti** — sección full width **al final**, `h2` en Editor’s Note (misma línea que carril de tienda en `Features/tienda-catalogo-filtros.md`): carril horizontal con scroll nativo o controles de desplazamiento accesibles; reutilizar componente de **tarjeta de producto** del catálogo si existe.

---

## 6. Criterios de aceptación

1. **Dado** un `slug` válido, **cuando** se carga la página, **entonces** se muestran migas con Inicio, Tienda y el nombre del producto actual.  
2. **Dado** un producto con 1–4 imágenes, **cuando** se renderiza la ficha, **entonces** se muestran todas hasta un máximo de 4 y cada `<img>` tiene `alt` descriptivo.  
3. **Dado** un producto con más de 4 imágenes en origen, **cuando** se aplica el contrato §15, **entonces** solo se muestran 4 (orden documentado en datos o API).  
4. **Dado** un producto sin materiales/cuidados/tallas en datos, **cuando** se muestra la ficha, **entonces** no aparecen bloques vacíos ni “Lorem ipsum”.  
5. **Dado** un producto disponible para añadir al carrito, **cuando** el usuario pulsa **Añadir al carrito**, **entonces** el producto (identificador acordado con carrito) se añade con cantidad 1 por defecto.  
6. **Dado** un producto agotado o no añadible, **cuando** se muestra la ficha, **entonces** el CTA está deshabilitado o sustituido por mensaje claro y no hay error silencioso.  
7. **Dado** la sección de recomendados, **cuando** hay otros productos en el dataset, **entonces** el producto actual **no** aparece en el carril y el título visible es **«Recomendados para ti»** (u homólogo aprobado por marca).  
8. **Dado** un `slug` inexistente, **cuando** se navega a la URL, **entonces** se muestra estado 404 o vacío con enlace a `/tienda` (un solo criterio por implementación, documentado en la tarea).

---

## 7. Dependencias de datos / API

- **Detalle por slug:** cuerpo con nombre, slug, precio, descripciones, materiales[], imágenes[] (máx. 4 expuestas al cliente de storefront), flags de disponibilidad, atributos opcionales (talla, cuidados).  
- **Recomendados:** mismo shape resumido que listado §14 o subconjunto; exclusión del `id`/`slug` actual en cliente o servidor.  
- **TODO:** al conectar API, actualizar `Spec/api_spec.md` con operación y DTOs; alinear con `Spec/db_schema.md` si cambia el modelo de imágenes.

---

## 8. Accesibilidad y SEO

- Migas dentro de `<nav aria-label="Migas de pan">`; contraste AA en textos y botones.  
- Un solo `h1` por página con el nombre del producto.  
- Metadatos de página (`document.title`) incluyen nombre del producto (**RNF-05**).

---

## 9. Referencias cruzadas

| Documento | Uso |
|-----------|-----|
| `Spec/produtc.md` §15 | Contrato normativo |
| `Features/tienda-catalogo-filtros.md` | Paridad de tarjeta y tono de recomendados |
| `tasks/task-tienda-producto-detalle.md` | Implementación y checklist |
