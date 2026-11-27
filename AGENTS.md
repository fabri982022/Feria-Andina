# Feria Andina · instrucciones para agentes de IA
## Stack
- Front: React + TypeScript + Redux Toolkit (carpeta /web)
- Back: Node + Express + PostgreSQL (carpeta /api)
## Comandos
- Instalar dependencias: npm install
- Correr tests: npm test
- Revisar estilo: npm run lint
## Convenciones
- TypeScript estricto: no usar `any`.
- Nombres del dominio en español: producto, pedido, cooperativa.
- Commits con Conventional Commits (feat:, fix:, docs:, test:).
## No hacer
- No agregar dependencias nuevas sin avisar.
- No leer ni modificar archivos .env.
- No cambiar la estructura de carpetas.

Creá la función calcularTotal(items) en web/src/carrito/calcularTotal.ts.
Cada item tiene { precio: number; cantidad: number; descuento?: number }, donde descuento va de 0 a 1.
Devolvé el total redondeado a 2 decimales.
Si alguna cantidad es negativa, lanzá un Error con el mensaje "Cantidad inválida".

Si algún descuento es mayor a 1 o menor a 0, lanzá un Error con el mensaje "Descuento inválido".
Agregá tests con Vitest para: carrito vacío, un producto con descuento y cantidad negativa.

empieza con esa tarea, peor ahora haz tu versión a lo que está en copilot, no sobre-escribas, haz los test de la funcion que hagas pero con tu version.