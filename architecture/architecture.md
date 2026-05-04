# Architecture

## Stack base

- **Frontend:** React + TypeScript
- **Backend:** NestJS + TypeScript
- **Base de datos:** PostgreSQL
- **ORM:** Prisma
- **Contrato API:** OpenAPI (fuente de verdad del contrato; generación o sincronización con el backend)
- **Auth:** JWT con refresh token
- **Validación:** DTOs y validación de entrada en backend (antes de ejecutar lógica de negocio)

## Backend standard

- NestJS con TypeScript
- **Arquitectura modular por dominio:** cada *feature* vive en su propio módulo Nest; no organización global “solo por tipo” (p. ej. un solo módulo `controllers`/`services` para todo el sistema)
- API REST bajo `/api/v1` (ver `Spec/api_spec.md`)
- Validación por DTOs (`class-validator` / pipes) en **todos** los endpoints que reciban cuerpo, query o params mutables
- Documentación con OpenAPI (Swagger) alineada al comportamiento real
- ORM: Prisma
- Base de datos: PostgreSQL
- **Lógica de negocio en servicios** de dominio; controladores delgados (orquestación, HTTP, status codes)
- **Migraciones:** solo cambios de esquema vía Prisma Migrate (ver `Spec/db_schema.md`)

## Frontend standard

- React + TypeScript
- **Landing (MVP):** la barra de navegación superior de la home (módulos, lockup central, rutas) está contratada en `Spec/produtc.md` §12 y detallada en `Features/home-navbar.md`; cambios de IA o slugs actualizan primero el spec.
- Tipografía, color, layout y UI: ver `architecture/system-design.md`
- Consumo de API conforme al contrato OpenAPI (tipos generados o capa cliente explícita alineada al spec)
- Sin duplicar reglas de negocio que deban ser autoridad del backend; validación UX opcional, autoridad en DTOs/servicios

## Cross-cutting concerns

- Auth con **JWT de acceso** + **refresh token** (rotación y revocación según diseño de auth module)
- Manejo centralizado de errores (filtro/exception handler) con el **formato de error único** definido en `Spec/api_spec.md`
- Variables sensibles **solo** vía `.env` / secret manager por entorno; nunca en código ni en el cliente
- Variables de entorno por entorno (dev / staging / prod)
- Logging estructurado (correlación de request cuando aplique)

## Reglas base de ingeniería

- Todo el código de aplicación en **TypeScript**
- **Toda** la API documentada en OpenAPI; si cambia el comportamiento, cambia el spec
- Cada feature en un **módulo** Nest acotado al dominio
- Cada endpoint **valida el input** (DTO + pipe) antes de invocar servicios
- **Ningún endpoint** responde formatos improvisados: usar los envelopes de éxito/error de `Spec/api_spec.md`
- **Errores** siempre con la misma estructura (`success`, `message`, `errors`)
- Base de datos con **migraciones** versionadas (Prisma)
- **Tests mínimos** para lógica crítica (servicios con reglas de negocio, utilidades de auth/pagos cuando existan)
