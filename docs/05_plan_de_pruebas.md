# Plan de pruebas

> Documento consolidado el 2026-11-27 a partir del código y los registros del repositorio.

| Archivo | Qué cubre |
|---|---|
| `tests/documentador.test.js` | casos normales, límites, errores y abuso |
| `tests/clienteGemini.test.js` | clave en cabecera, errores HTTP, modelo no válido |
| `tests/cli.test.js` | demo, sin clave, archivo inexistente, sin argumentos |
| `tests/*.reglas.test.js` | particiones, valores límite y tablas de decisión |
| `tests/datosSinteticos.test.js` | casos difíciles con datos inventados |

Reglas, casos y errores provocados: [registro_pruebas.md](../registro_pruebas.md).

Ejecutar: `npm test` y `npm run lint`. Criterio de salida: todas las pruebas pasan y el linter no da avisos.

**No cubierto:** llamada real a Gemini, vista en VS Code y comprobación de que la IA no cambió el código.
