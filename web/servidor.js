/* Pantalla local para presentar el proyecto. Uso: npm run web */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { documentarCodigo } = require('../src/documentador');
const { crearClienteGemini } = require('../src/clienteGemini');
const { pistaDeError } = require('../src/cli');

const PUERTO = 3000;
const PAGINA = path.join(__dirname, 'index.html');

/** Cliente simulado: devuelve el mismo código con una nota de ejemplo. */
const clienteDemo = {
  async generar(prompt) {
    const codigo = prompt.split('<<<INICIO_CODIGO>>>\n')[1].split('\n<<<FIN_CODIGO>>>')[0];
    return '/**\n * (Modo demostración) Nota de ejemplo, sin IA real.\n */\n' + codigo;
  },
};

/** Envía una respuesta JSON. */
function responder(res, estado, datos) {
  res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(datos));
}

/** Atiende la página y la petición de documentar. */
async function atender(req, res) {
  // Solo se aceptan peticiones dirigidas a este equipo.
  if (![`localhost:${PUERTO}`, `127.0.0.1:${PUERTO}`].includes(req.headers.host)) {
    return responder(res, 403, { error: 'Acceso no permitido' });
  }
  const conClave = Boolean(process.env.GEMINI_API_KEY);
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(PAGINA));
  }
  if (req.method === 'GET' && req.url === '/modo') {
    return responder(res, 200, { real: conClave });
  }
  if (req.method !== 'POST' || req.url !== '/documentar' || req.headers['content-type'] !== 'application/json') {
    return responder(res, 404, { error: 'No encontrado' });
  }
  try {
    let cuerpo = '';
    req.setEncoding('utf8');
    for await (const parte of req) {
      cuerpo += parte;
      if (cuerpo.length > 100000) throw new Error('El texto enviado es demasiado grande');
    }
    const { codigo } = JSON.parse(cuerpo);
    const cliente = conClave ? crearClienteGemini() : clienteDemo;
    return responder(res, 200, { resultado: await documentarCodigo(codigo, cliente) });
  } catch (error) {
    const pista = pistaDeError(error.cause);
    return responder(res, 400, { error: pista ? `${error.message}\nPista: ${pista}` : error.message });
  }
}

const RUTA_ENV = path.join(__dirname, '..', '.env');
if (typeof process.loadEnvFile === 'function' && fs.existsSync(RUTA_ENV)) {
  process.loadEnvFile(RUTA_ENV);
}
http.createServer(atender).listen(PUERTO, '127.0.0.1', () => {
  // eslint-disable-next-line no-console
  console.log(`Abre en el navegador: http://localhost:${PUERTO}`);
  // eslint-disable-next-line no-console
  console.log('Para cerrar: Ctrl + C');
});
