# DB Schema

## Standard

- PostgreSQL
- Prisma ORM
- UUID como primary key
- timestamps: `created_at`, `updated_at`
- soft delete cuando aplique (`deleted_at` o flag equivalente; queries de aplicación filtrando registros activos salvo admin/export)
- **Migraciones:** todo cambio de esquema pasa por **Prisma Migrate** (historial versionado en el repo); en entornos compartidos no aplicar DDL manual fuera de migraciones
