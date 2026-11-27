# Diseño y decisiones (ADR)

> Documento consolidado el 2026-11-27 a partir del código y los registros del repositorio.

```
archivo.js -> cli.js -> documentador.js -> clienteGemini.js -> API Gemini
              (--demo usa un cliente simulado)
```
## ADR-01: inyectar el cliente de IA
**Estado:** aceptada. **Contexto:** las pruebas no deben depender de claves, cuota ni respuestas cambiantes. **Decisión:** `documentarCodigo(codigo, clienteIA)`. **Alternativa rechazada:** usar el SDK y `process.env` dentro de la función. **Consecuencia:** se puede cambiar de proveedor escribiendo otro cliente.

## ADR-02: código entre marcas
**Estado:** aceptada. **Decisión:** separar instrucción y datos y rechazar las marcas en la entrada. **Consecuencia:** mitiga la inyección de prompt, no la elimina.

## ADR-03: no exigir el código idéntico
**Estado:** aceptada con riesgo. **Contexto:** la IA puede cambiar espacios. **Consecuencia:** la IA podría cambiar el código; el usuario debe revisar el diff.

## ADR-04: pantalla local para la demostración (2026-11-27)
**Estado:** aceptada. **Decisión:** agregar `web/`, una pantalla servida solo en `127.0.0.1` que reutiliza `documentarCodigo`. La clave no llega al navegador. No es la API centralizada: no tiene usuarios ni acceso desde otros equipos. **Consecuencia:** no tiene pruebas automáticas.
