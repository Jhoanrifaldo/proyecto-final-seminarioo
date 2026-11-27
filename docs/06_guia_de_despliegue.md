# Guía de despliegue

> Documento consolidado el 2026-11-27 a partir del código y los registros del repositorio.

Es una herramienta local; no hay servidor.

1. Instalar Node.js 20.12 o superior y Git.
2. `git clone https://github.com/Jhoanrifaldo/proyecto-seminariooo.git` y `cd proyecto-seminariooo`
3. `npm ci`
4. Verificar: `npm test`, `npm run lint`, `npm run demo`
5. Para usar Gemini: copiar `.env.example` como `.env` y poner la clave.
6. `node src/cli.js archivo.js > archivo.documentado.js`

**Volver atrás:** `git checkout <commit anterior>` y `npm ci`.
