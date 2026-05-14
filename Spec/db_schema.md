# DB Schema

## Standard

- PostgreSQL
- Prisma ORM
- UUID como primary key
- timestamps: `created_at`, `updated_at`
- soft delete cuando aplique (`deleted_at` o flag equivalente; queries de aplicación filtrando registros activos salvo admin/export)
- **Migraciones:** todo cambio de esquema pasa por **Prisma Migrate** (historial versionado en el repo); en entornos compartidos no aplicar DDL manual fuera de migraciones

## Catálogo (orientación; detalle en `Spec/produtc.md` §14)

- **Producto:** `slug`, `precio`, relación con **categoría(s)** y con **materiales** (N:M vía tabla pivote típica `ProductMaterial` o equivalente).
- **Categoría:** `slug`, `nombre`, `orden`, visibilidad.
- **Material:** `slug`, `nombre` para filtros y ficha.

*(Los nombres de tablas/columnas exactos quedan en el schema Prisma cuando se implemente la tarea de tienda.)*

## Carrito / checkout (orientación; detalle en `Spec/produtc.md` §16 y RF-05)

- **Carrito (sesión):** entidad lógica con **líneas** (`producto_id`, `cantidad`, `precio_unitario_snapshot`, `created_at`) y opcionalmente **cupón aplicado** (`codigo`, `descuento_monto` o regla de cálculo referenciada); persistencia por **usuario** o **sesión anónima**.
- **Cupón / campaña:** tabla de **códigos** (`codigo`, `tipo` % o fijo, `valor`, `vigencia_desde` / `hasta`, `activo`, límites de uso) — validación en servidor antes de fijar descuento en pedido.
- **Pedido:** resultado de **checkout** (totales confirmados con envío/impuestos, estado, pago) — **RF-05**.
