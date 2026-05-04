# Agentes expertos — Canelavibes

Esta carpeta define **tres perfiles** para trabajo con IA (o revisión humana): cada uno **lee solo los specs que le corresponden** y **no improvisa** fuera de ellos. Objetivo: menos idas y vueltas, menos issues de inconsistencia, desarrollo **limpio y estandarizado**.

| Perfil | Archivo | Cuándo usarlo |
|--------|---------|----------------|
| **Diseño / UI** | `experto-diseno.md` | Layout, tipografía, color, componentes visuales, tokens, accesibilidad visual. (Figma/MCP solo si el proyecto lo reactiva.) |
| **Desarrollo fullstack** | `experto-desarrollo-fullstack.md` | NestJS, Prisma, API, auth, estructura de repo, contratos, migraciones, React consumiendo API. |
| **SDD (Spec/Feature/Task)** | `experto-sdd-especificaciones.md` | Mantener trazabilidad y consistencia entre `Spec/`, `Features/` y `tasks/`; actualizar definiciones, criterios y tareas en orden SDD. |

**Uso sugerido:** al iniciar un chat o agente en Cursor, pega o adjunta el contenido del perfil que aplique (o indica: *“sigue `agents/experto-diseno.md`”* / *“sigue `agents/experto-desarrollo-fullstack.md`”* / *“sigue `agents/experto-sdd-especificaciones.md`”*). Si una tarea toca ambos mundos, partes en dos fases: primero diseño (Figma + system design), luego desarrollo (arquitectura + specs técnicos). Para **solo** alinear documentación (`Spec/`, `Features/`, `tasks/`) tras un cambio, usa el perfil SDD.
