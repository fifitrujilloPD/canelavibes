# Tarea: Home — Frase (`Content`)

**Estado:** `done` (bloque base en `web/src/frase/*`, 2026-04-23; rotaciones y copy según acuerdo en chat: fila 1 chip −8°, fila 2 +8°, fila 3 −8°; chips **132×74px**; última frase **«limite.»**).

**Tipo:** implementación frontend (React + TypeScript), bloque presentacional.

**Comportamiento del agente:** actuar según `agents/experto-diseno.md` — Figma y `Features/home-frase.md` son fuente de verdad; tipografía y tono alineados a `architecture/system-design.md`; tokens antes que valores mágicos sueltos; sin inventar paleta ni patrones no documentados.

---

## Referencias (orden de lectura)

| Prioridad | Documento | Uso |
|-----------|-----------|-----|
| 1 | [`Features/home-frase.md`](../Features/home-frase.md) | Árbol de nodos, medidas, copy, chips, criterios de aceptación. |
| 2 | **Figma — frame `Content` (`21:475`)** | Paridad visual 1:1 (textos, colores, rotaciones, líneas, espaciados). |
| 3 | `architecture/system-design.md` | Geist / Editor’s Note, tono, motion y `prefers-reduced-motion`. |
| 4 | `agents/experto-diseno.md` | Reglas de handoff, accesibilidad, checklist de cierre. |

**Enlace directo (fuente de verdad visual):**  
[Design system — `Content` (node `21-475`)](https://www.figma.com/design/9y49c3SDPEdU8fHR3UR05g/Design-system?node-id=21-475&t=AwYlhM2znHj4FBRj-4)

**Validación:** usar MCP **Figma Desktop** (`get_metadata`, `get_design_context`, capturas si hace falta) sobre el nodo **`21:475`**; no usar URLs `localhost` del MCP en producción para assets.

---

## Objetivo de producto / diseño

Implementar en la home el bloque editorial **“frase”**: un contenedor blanco con líneas divisoras y un **headline** en tres filas que mezclan **tipografía display** (Geist SemiBold, 64px) con **tres chips de imagen** rotados (±8°), creando un ritmo visual “statement” entre texto en color principal (`#3b3c48`) y acentos en gris (`#757575`). El resultado debe poder validarse **fila a fila** contra el frame Figma enlazado.

---

## Intención visual (referente Figma `21:475`)

1. **Contenedor `Content`:** bloque limpio sobre `#ffffff`, bordes redondeados **16px**, padding horizontal **40px**, layout en columna centrado, `overflow: clip`. Transmite una pausa editorial entre secciones: mucho aire, tipografía grande, detalle gráfico en los chips (no un carrusel; es estático salvo que el equipo decida micro-interacción documentada).

2. **Líneas (`Line`):** dos reglas de **1px** y color **`#c4c4c4`**: una **encima** del bloque tipográfico y otra **debajo**, ancho al área útil (en diseño de referencia el hijo útil mide **1648px** con offset **x = 40** respecto al padre). Refuerzan el encuadre tipo “caja editorial” sin competir con el texto.

3. **Headline:** interior con **padding** `px 32px` / `py 140px`, **gap 16px** entre filas, tipografía **64px**, **letter-spacing -3.2px**, **line-height 70.4px**. Las tres líneas leen como un manifiesto fragmentado; el gris secundario no es decorativo: marca la segunda parte de la línea 1, el inicio de la línea 3 y equilibra el peso visual frente a las imágenes.

4. **Filas y chips:** cada fila es una **línea horizontal centrada** (altura de fila ~**74.8px**, gaps ~**11.4px**). Los chips son rectángulos ~**16:9** con borde **2px `#3b3c48`**, esquinas redondeadas **16px** pero **asimétricas** (variante por fila: `bl+tr` vs `br+tl` según spec). La **rotación** (+8° / -8°) aporta dinamismo “lookbook” sin animación obligatoria. El recorte de la foto (escala ~118%, desplazamiento vertical tipo cover) es parte del carácter editorial: no aplastar a un simple `object-cover` genérico sin revisar contra Figma.

5. **Fila 2:** tiene un **padding horizontal asimétrico** documentado en el feature (`pl` / `pr` en px) para centrar el conjunto imagen + texto en el ancho total; reproducción fiel o regla responsive explícita acordada (documentar si se desvía del píxel fijo).

---

## Alcance técnico (implementación)

- Componente raíz sugerido: **`HomeFrase`** (p. ej. `web/src/features/home/frase` o convención del repo), renderizando el árbol equivalente a **`21:475`**.
- Subcomponentes alineados a nodos: **`FraseLine1`**, **`FraseLine2`**, **`FraseLine3`**, **`FraseMediaChip`** (props mínimas: `src`, `rotation: 8 | -8`, `cornerVariant: 'bl-tr' | 'br-tl'`).
- **Assets (vigente):** tres PNG de marca en `web/public/frase/` (`chip-fila-1-textura-materiales.png`, `chip-fila-2-modelos-grupo.png`, `chip-fila-3-bolso-crochet.png`), referenciados en `web/src/frase/fraseMedia.ts`. Los nombres JPG del feature Figma siguen siendo referencia de export si se reemplaza por diseño final.
- **Estilos:** mapear colores y espaciados a **tokens** del proyecto cuando existan; si no, definir variables CSS con los mismos valores que el feature (`--color-frase-text`, `--color-frase-muted`, etc.) sin variantes no aprobadas.
- **Copy:** usar el texto **exacto de los nodos Figma** listado en `Features/home-frase.md`; cualquier corrección ortográfica (“materiales”, “Límites”) debe documentarse como **cambio aprobado respecto al diseño**.

---

## Comportamiento responsive y motion

- **Desktop (1728px de referencia):** priorizar **paridad** con el frame; tipografía con `clamp` solo si el equipo define breakpoints en el spec.
- **Móvil:** sin frame dedicado en Figma → mantener orden DOM fila a fila, permitir **wrap** sin partir palabra + imagen a mitad de frase; revisar que el padding asimétrico de la fila 2 no deje “huecos muertos”.
- **Motion:** opcional; si se añade hover o entrada, respetar **`prefers-reduced-motion`**.

---

## Accesibilidad (no negociable)

- Orden de lectura: fila 1 → 2 → 3, coherente con el orden visual.
- Imágenes entre textos: si el mensaje ya está en texto adyacente, **`alt=""`** y `role="presentation"`; si aportan información, `alt` descriptivo (criterio en el feature).

---

## Checklist de implementación

- [ ] Nodo Figma **`21:475`** revisado con MCP (metadata + design context).
- [ ] Contenedor: fondo blanco, `px-[40px]`, `rounded-[16px]`, columna centrada, overflow clip.
- [ ] Líneas superior e inferior: **1px**, **`#c4c4c4`**, ancho al área útil.
- [ ] Headline: padding `32` / `140`, gap filas `16px`, tipo **64px**, tracking **-3.2px**, leading **70.4px**, Geist semibold.
- [ ] Textos y colores por fila según tablas del feature (`#3b3c48` / `#757575`).
- [x] Tres chips: PNG de marca en `/frase/` vía `fraseMedia.ts`, **±8°**, borde **2px `#3b3c48`**, radios **16px** en el par de esquinas correcto por fila, overflow hidden en el clip.
- [ ] Fila 2: padding horizontal según spec (o equivalente proporcional documentado).
- [ ] Criterios de aceptación del §10 de `Features/home-frase.md` marcados como cumplidos tras QA visual.

---

## Entregables

- Código del bloque en la ruta acordada del frontend + import en la página home.
- Assets en repo o CDN con nombres/rutas documentadas.
- Actualización mínima de trazabilidad SDD si el proyecto lo exige (p. ej. referencia cruzada en `Spec/produtc.md` o changelog), sin reescribir el feature salvo decisión de producto.

---

## Riesgos / bloqueos

- **Paridad píxel vs tokens:** si los tokens existentes no coinciden con Figma, acordar nuevos tokens o excepción documentada; no “aproximar” sin registro.
- **Copy vs marca:** desalineación ortográfica entre Figma y legal/marca → bloquear hasta criterio explícito.
- **Figma Desktop no disponible:** fallback a inspección manual del archivo enlazado y capturas exportadas; no improvisar medidas.

---

## Frase de activación (para el agente en el chat)

> Actúa como el agente definido en `agents/experto-diseno.md`. Lee `architecture/system-design.md` y `Features/home-frase.md`. Implementa el bloque `Content` (`21:475`) con paridad contra [este frame en Figma](https://www.figma.com/design/9y49c3SDPEdU8fHR3UR05g/Design-system?node-id=21-475&t=AwYlhM2znHj4FBRj-4). No desvíes tipografía, colores ni layout respecto al spec; si falta información, marca TODO o pide decisión — no improvises.
