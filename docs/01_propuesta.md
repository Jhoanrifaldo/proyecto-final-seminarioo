# Propuesta

> Documento consolidado el 2026-11-27 a partir del código y los registros del repositorio.

**Problema.** Documentar funciones a mano toma tiempo y suele dejarse sin hacer; sin JSDoc, el editor no explica qué recibe ni qué devuelve una función.

**Usuario.** Persona que programa en JavaScript con VS Code y necesita documentar bloques de código.

**Solución.** Un módulo y una línea de comandos en Node.js que envían el código a Gemini con un prompt estricto y devuelven el código con JSDoc.

**Alcance actual.** Módulo `documentarCodigo`, cliente de Gemini y CLI con modo demo.

**Fuera del alcance actual.** API HTTP centralizada y extensión de VS Code.

**Métrica de éxito.** VS Code muestra la documentación al pasar el ratón sobre la función sin corregir nada. Aún no se ha medido.
