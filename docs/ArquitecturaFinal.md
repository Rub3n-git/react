# Arquitectura Final — TypeScript + React

## Genéricos
`DataTable<T>` y `RespuestaAPI<T>` evitan duplicar interfaces.
Una sola definición sirve para cualquier entidad. Sin genéricos
necesitaríamos DataTableEstudiante, DataTableAsignatura, etc.

## Uniones Discriminadas
`EstadoMatricula` elimina propiedades opcionales ambiguas.
Cada estado tiene sus propias propiedades obligatorias.
TypeScript garantiza al 100% qué propiedades existen en cada rama.

## never en switch
El bloque default con never garantiza que si se añade un nuevo
estado a EstadoMatricula, el compilador obliga a actualizarlo
en todas las funciones afectadas antes de poder compilar.

## Utility Types
- Partial<T>: estado de edición en DataTable — el usuario
  puede rellenar campo a campo sin que el estado sea inválido.
- Omit<T,K>: vistas seguras de entidades sin datos sensibles.
- Record<K,T>: diccionarios tipados para índices por ID.

## TypeScript vs JavaScript
En JS todos estos errores aparecerían en runtime:
- Prop olvidada en un componente → pantalla rota
- Estado no manejado en switch → comportamiento silencioso
- Propiedad inexistente en objeto → undefined
- Tipo incorrecto en función → NaN o excepción

Con TypeScript todos se detectan en compilación,
antes de llegar al navegador del usuario.