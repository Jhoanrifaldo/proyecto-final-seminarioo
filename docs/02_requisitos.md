# Requisitos

> Documento consolidado el 2026-11-27 a partir del código y los registros del repositorio.

## HU-01 (Must)
Como desarrollador, quiero enviar un bloque de código sin comentarios y recibirlo documentado con JSDoc, sin texto adicional, para pegarlo en mi editor.

**Aceptación:** dado un código válido de máximo 10.000 caracteres, cuando lo envío, recibo al menos un bloque `/** ... */` sin cercas de Markdown ni charla.

## Funcionales
- RF-1: rechazar código vacío, no textual o mayor de 10.000 caracteres sin llamar a la IA.
- RF-2: quitar las cercas de Markdown.
- RF-3: rechazar respuestas vacías o sin JSDoc.

## No funcionales
- RNF-1: tiempo límite de 30 s.
- RNF-2: la clave no está en el código, la URL ni los mensajes de error.
- RNF-3: las pruebas no necesitan internet ni clave.
