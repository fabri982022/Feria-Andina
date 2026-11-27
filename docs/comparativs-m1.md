# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: Copilot
- Herramienta B: Antigravity

## Comparación
| Criterio | Copilot | Antigravity |
|---|---|---|
| Tiempo hasta una versión aceptable | 1 hora | 2 horas |
| Correcciones necesarias | 2 | 3 |
| Tests (¿pasan? ¿cubren casos borde?) | Si, pasan pero no cubren todos los casos borde | 
Si, pasan y cubren todos los casos borde |
| Fidelidad a AGENTS.md | Media | Alta |

## Qué acepté, qué corregí y por qué

De parte de Copilot acepte una función que calcula el total, mucho más reducido del que yo habria pensado, pero que funciona. Corregí el tema de los decimales y agregué un test para el caso borde de cantidad negativa. ahora de parte de Antigravity, acepté la función que calcula el total, que es más larga y detallada, pero que también funciona. Corregí el tema de los decimales y agregué un test para el caso borde de cantidad negativa. en ambos casos, los tests pasaron

## Un caso borde que el prompt no contemplaba

Un caso borde que el prompt no contemplaba es cuando el descuento es mayor a 1 o menor a 0. En ese caso, la función debería lanzar un Error con el mensaje "Descuento inválido". Agregué un test para este caso borde y la función lo maneja correctamente.

## Para qué tarea usaría cada herramienta

Para esta tarea, usaría Antigravity, ya que me dio una función más detallada y completa, y los tests cubren todos los casos borde. Copilot me dio una función más reducida, pero no cubre todos los casos borde.
