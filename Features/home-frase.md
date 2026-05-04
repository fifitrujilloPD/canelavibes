# Feature: Home — Frase (bloque `Content`)

**Alcance Figma:** únicamente el frame **`Content` (`21:475`)**. La implementación debe poder validarse **1:1** contra ese nodo (textos, colores, imágenes, rotaciones, líneas y espaciados) usando el archivo enlazado y el MCP **Figma Desktop**.

| Recurso | URL |
|--------|-----|
| **Sección completa (fuente de verdad)** | [Figma — `Content` `21-475`](https://www.figma.com/design/9y49c3SDPEdU8fHR3UR05g/Design-system?node-id=21-475&t=AwYlhM2znHj4FBRj-4) |

---

## 1. Árbol Figma (MCP `get_metadata`)

```
21:475 Content  (1728 × 538.4)
├── 21:511 Line  (1648 × 1, x=40)
├── 21:477 Headline  (1648 × 536.4, x=40, y=1)
│   ├── 21:478 "1"  (fila 1)
│   ├── 21:490 "2"  (fila 2)
│   └── 21:499 "3"  (fila 3)
└── 26:1038 Line  (1648 × 1, x=40, y≈537.4)
```

---

## 2. Contenedor raíz `21:475` · `Content`

Parámetros del **`get_design_context`** (referencia de implementación):

| Propiedad | Valor |
|-----------|--------|
| Fondo | `#ffffff` (`bg-white`) |
| Layout | columna (`flex-col`), ítems centrados en el eje cruzado, `overflow: clip` |
| Padding horizontal | **`40px`** (`px-[40px]`) |
| Radio del bloque | **`16px`** (`rounded-[16px]`) |
| `size-full` | Ocupa el ancho disponible del padre en el documento de diseño |

---

## 3. Líneas divisoras · `21:511` y `26:1038` · `Line`

- Altura **1px**, ancho **100%** del área útil (en diseño el frame hijo mide **1648px** con `x=40` respecto a `Content`).
- Color **`#c4c4c4`** (`bg-[#c4c4c4]`).
- Una línea **arriba** del bloque tipográfico, otra **abajo** del `Headline`.

---

## 4. Bloque tipográfico · `21:477` · `Headline`

| Propiedad | Valor |
|-----------|--------|
| Layout | columna, `gap` entre filas **`16px`** |
| Padding | horizontal **`32px`**, vertical **`140px`** (`px-[32px] py-[140px]`) |
| Radio | **`16px`** |
| Ancho | **`100%`** del contenedor |

### Tipografía (tokens del nodo)

- Familia: **Geist SemiBold** (en CSS del proyecto: `font-family` equivalente a Geist, peso semibold).
- Tamaño: **`64px`**
- **Tracking:** **`-3.2px`**
- **Leading / `line-height`:** **`70.4px`** (clase generada `leading-[70.4px]` en referencia MCP).
- Colores de texto:
  - **`#3b3c48`** — fragmentos en “color principal”.
  - **`#757575`** — fragmentos en gris (segunda parte de la línea 1, primera parte de la línea 3 en el diseño).

> **Copy exacto de los nodos de texto en Figma** (para paridad visual con el archivo):  
> `Ideas audaces` · `Variedad de materiale` · `Precisión en cada punto` · `Diseño sin` · `Limites`  
> Si en producción se exige ortografía distinta (p. ej. “materiales”, “Límites”), documentarlo como **cambio respecto al diseño** aprobado por marca.

---

## 5. Filas — estructura, gaps y alineación

Cada fila es un `flex` horizontal, **`items-center`**, **`justify-center`**, altura de fila **`74.8px`**, **`gap`** horizontal **`~11.4px`** (`11.4px` filas 1 y 3; fila 2 **`11.444px`** en referencia MCP).

### Fila `21:478` · nombre **"1"**

| Orden | Nodo | Rol | Detalle |
|-------|------|-----|---------|
| 1 | `21:480` → `21:481` | Texto | **Ideas audaces** · color `#3b3c48` |
| 2 | `21:482` → … | Imagen | Chip con rotación **`+8°`** (`rotate-8` en ref. MCP) |
| 3 | `21:488` → `21:489` | Texto | **Variedad de materiale** · color `#757575` |

### Fila `21:490` · nombre **"2"**

- Padding horizontal asimétrico en referencia MCP: **`pl-[414.7px]`** · **`pr-[419.26px]`** (centrado del conjunto imagen + texto en el ancho de la fila).
- **`gap-[11.444px]`**

| Orden | Nodo | Rol | Detalle |
|-------|------|-----|---------|
| 1 | `21:491` → … | Imagen | Chip con rotación **`-8°`** (`-rotate-8`) |
| 2 | `21:497` → `21:498` | Texto | **Precisión en cada punto** · color `#3b3c48` |

### Fila `21:499` · nombre **"3"**

| Orden | Nodo | Rol | Detalle |
|-------|------|-----|---------|
| 1 | `21:501` → `21:502` | Texto | **Diseño sin** · color `#757575` |
| 2 | `21:503` → … | Imagen | Chip con rotación **`+8°`** |
| 3 | `21:509` → `21:510` | Texto | **Limites** · color `#3b3c48` |

---

## 6. Chips de imagen (tres assets — mismos nombres que en Figma)

Cada chip vive bajo un wrapper **`Image/video:css-transform`** (`21:482`, `21:491`, `21:503`). Dentro, el bloque **`Image/video`** tiene:

| Fila | Nodo imagen | Asset en Figma (nombre de capa / export) |
|------|-------------|------------------------------------------|
| 1 | `21:485` | **`hpK2jiBaOZYg5CRERfR8Du1A4.jpg`** |
| 2 | `21:494` | **`rwxqhSPLCEUd9f042FJNbwEnA.jpg`** |
| 3 | `21:506` | **`xYIjrYqPZg27nDGjg3uDQa6GE.jpg`** |

**Implementación actual (marca):** los tres chips cargan PNG locales bajo **`/frase/`** (`chip-fila-1-textura-materiales.png`, `chip-fila-2-modelos-grupo.png`, `chip-fila-3-bolso-crochet.png`), definidos en `web/src/frase/fraseMedia.ts`. Sustituir esos archivos si el export Figma definitivo reemplaza los binarios.

### Paridad visual del recorte (MCP)

- Contenedor exterior del chip: ~**`142.11px`** × ~**`92.59px`** (según fila, valores `142.111` / `142.12` en ref.).
- **Proporción** del contenedor de media: **~16:9** (`aspect-[1.77778/1]` en referencia).
- Imagen posicionada con **escala vertical** ~**118.41%** / **118.43%** y **`top`** ~**`-9.21%`** respecto al contenedor (recorte tipo “cover” editorial).
- **Borde:** **`2px solid #3b3c48`**, inset absoluto copiando la forma del clip.
- **Esquinas asimétricas (16px):**
  - Filas **1** y **3** (`21:483`, `21:504`): **`border-bottom-left-radius`** + **`border-top-right-radius`** → **`16px`**.
  - Fila **2** (`21:492`): **`border-bottom-right`** + **`border-top-left`** → **`16px`**.
- **`overflow: hidden`** en el clip de la foto.

Exportar los **tres JPG** desde Figma (o usar los mismos binarios) y servirlos desde CDN/repo; **no** depender de URLs `localhost` del MCP en producción.

**Changelog implementación:** 2026-04-23 — chips servidos desde PNG locales `/frase/` y `FRASE_CHIP_IMAGES` (ver §6).

---

## 7. Comportamiento y responsive

- **Desktop:** mantener la misma secuencia, gaps y paddings relativos al ancho del diseño (**1728px** de referencia); escalar tipografía con `clamp` solo si el equipo define breakpoints — si no, priorizar **paridad** en viewport de referencia.
- **Móvil:** si el diseño no tiene frame dedicado, replicar orden DOM fila a fila y permitir **wrap** sin intercalar palabra e imagen a mitad de frase; ajustar `pl`/`pr` de la fila 2 para no dejar huecos vacíos.
- **Hover / motion:** opcional; si se añade, respetar **`prefers-reduced-motion`**.

---

## 8. Accesibilidad

- Orden de lectura en el DOM: fila 1 → fila 2 → fila 3, coincidiendo con el orden visual.
- Imágenes entre textos: si el mensaje ya está en texto cercano, **`alt=""`** y `role="presentation"`; si aportan información, `alt` descriptivo.

---

## 9. Implementación (React + TypeScript)

- Componente raíz sugerido: **`HomeFrase`** (o `features/home/frase`) que renderice el árbol **`21:475`**.
- Subcomponentes alineados a nodos: **`FraseLine1`**, **`FraseLine2`**, **`FraseLine3`**, **`FraseMediaChip`** (props: `src`, `rotation`, `cornerVariant: 'bl-tr' | 'br-tl'`).
- Estilos: traducir medidas y colores a **tokens** del proyecto (no acoplar el repo a Tailwind generado por MCP salvo que ya sea el stack).

---

## 10. Criterios de aceptación

- [ ] Maquetación revisada contra Figma [**`21-475`**](https://www.figma.com/design/9y49c3SDPEdU8fHR3UR05g/Design-system?node-id=21-475&t=AwYlhM2znHj4FBRj-4) (MCP o inspección en archivo).
- [ ] Líneas **`21:511`** y **`26:1038`**, bloque **`21:477`** con padding y `gap` especificados.
- [ ] Tres filas con textos **iguales a los nodos** y colores **`#3b3c48` / `#757575`** según tabla de filas.
- [ ] Tres imágenes **correctas** (nombres de asset arriba), rotación **±8°**, borde **2px `#3b3c48`**, radios **16px** en el par de esquinas que corresponda por fila.
- [ ] Fila 2 con padding horizontal **`414.7px` / `419.26px`** (o equivalente proporcional si se define regla responsive explícita).
