# PrediccionViviendasMongoDB

Implementación de una base de datos NoSQL en **MongoDB** para la gestión y análisis de precios de viviendas (Fase 2 - UNAD).

## Estructura del Repositorio
- `datos vivienda.csv`: Dataset base con más de 100 registros de propiedades.
- `inserción.js`: Creación de la base de datos e inserción masiva de documentos (`insertMany`).
- `selección.js`: Consultas de lectura y búsqueda básica (`find`).
- `actualización.js`: Modificación de registros (`updateOne`).
- `eliminacion.js`: Eliminación controlada de documentos (`deleteOne`).
- `filtros.js`: Consultas con operadores de comparación (`$gt`, `$lt`, etc.).
- `join_lookup.js`: Creación de la colección auxiliar `zonas` y consulta de unión entre colecciones (`$lookup`).
- `operaciones.js`: Consultas de agregación estadística (`$group`, `$sum`, `$avg`, `$max`, `$min`).
