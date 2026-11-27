# Plan de operación

> Documento consolidado el 2026-11-27 a partir del código y los registros del repositorio.

**Responsable:** el autor del repositorio.

| Situación | Cómo se nota | Qué hacer |
|---|---|---|
| Falta la clave | mensaje `Falta ... GEMINI_API_KEY` | revisar `.env` |
| Gemini falla o no hay cuota | `No se pudo obtener respuesta de la IA` | reintentar; revisar clave, cuota y modelo |
| Demora | `La IA tardó más de 30000 ms` | reintentar con un archivo menor |
| Modelo retirado | falla toda llamada | cambiar `GEMINI_MODELO` |
| Clave expuesta | aparece en un archivo o captura | revocarla y crear otra |

**Mantenimiento mensual:** `npm audit`, `npm test` y revisar los términos de Gemini.
**Pendiente:** no hay registro de errores ni métricas.
