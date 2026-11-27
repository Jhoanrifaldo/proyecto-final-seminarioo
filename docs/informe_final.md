# Informe final del proyecto integrador

**Sistema Automatizado de Documentación de Código (JSDoc) con IA**
Autor: Jhoan Steven Rifaldo · Seminario de IA Aplicada al Ciclo de Vida del Software · FET · 27 de noviembre de 2026
Repositorio: <https://github.com/Jhoanrifaldo/proyecto-seminariooo>

## 1. Problema, usuario y solución

Documentar funciones a mano toma tiempo y suele quedar sin hacer. Sin documentación, quien lee el código no sabe qué recibe una función ni qué devuelve.

El usuario es una persona que programa en JavaScript con VS Code. Necesita documentar un bloque de código sin reescribirlo y sin limpiar la respuesta de un chat.

La solución recibe un archivo o bloque de código, lo envía a Gemini con un prompt estricto y devuelve el código con comentarios JSDoc. La historia implementada es HU-01 ([`README.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/README.md)).

**Alcance real.** Funciona como módulo de Node.js y como línea de comandos. La API HTTP centralizada y la extensión de VS Code que se pensaron al inicio no están construidas. La métrica de éxito (ver la documentación al pasar el ratón en VS Code sin corregir nada) todavía no se ha medido.

## 2. Arquitectura y funcionamiento

```
archivo.js -> cli.js -> documentador.js -> clienteGemini.js -> API de Gemini
```

| Parte | Responsabilidad |
|---|---|
| [`src/cli.js`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/src/cli.js) | Lee el archivo, elige Gemini o modo demo e imprime el resultado. |
| [`src/documentador.js`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/src/documentador.js) | Valida la entrada, arma el prompt, aplica tiempo límite, limpia y comprueba la respuesta. |
| [`src/clienteGemini.js`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/src/clienteGemini.js) | Llama a la API REST de Gemini con la clave en una cabecera. |

El flujo de `documentarCodigo` tiene seis pasos:

1. Rechaza código que no sea texto, esté vacío, supere 10.000 caracteres o traiga las marcas internas.
2. Comprueba que el cliente de IA tenga el método `generar`.
3. Encierra el código entre `<<<INICIO_CODIGO>>>` y `<<<FIN_CODIGO>>>`.
4. Pide la respuesta con un máximo de 30 segundos.
5. Quita las cercas de Markdown.
6. Exige que exista al menos un bloque `/**`.

El cliente de IA se recibe como parámetro. Por eso las pruebas usan un cliente falso y no necesitan clave ni internet.

## 3. La IA en el ciclo de vida

El asistente usado fue Claude (Anthropic), en modo chat y agente. Gemini es la IA que usa el producto al ejecutarse. Los documentos de la carpeta `docs/` se consolidaron el 27 de noviembre con apoyo de Claude, a partir del código y los registros existentes.

| Fase | Herramienta y propósito | Cómo se verificó | Evidencia |
|---|---|---|---|
| Requisitos | Claude: redactar historia, criterio y casos límite. | Cada caso límite se contrastó con pruebas. | [`README.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/README.md), [`docs/02_requisitos.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/docs/02_requisitos.md), commit [`46e4a27`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/46e4a27) |
| Diseño | Claude: propuso inyectar el cliente de IA. | Las pruebas corren sin clave ni conexión. | [`docs/03_diseno_y_adr.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/docs/03_diseno_y_adr.md), bitácora entradas 1 y 4 |
| Codificación | Claude: implementar y refactorizar `documentarCodigo`. | Pruebas escritas antes del código. | [`src/documentador.js`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/src/documentador.js), commits [`8fb27ec`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/8fb27ec) y [`c7e7e59`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/c7e7e59) |
| Pruebas | Claude: proponer pruebas con clientes falsos. | Primero en rojo; en la semana 7 se rompió el código a propósito. | [`registro_pruebas.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/registro_pruebas.md), commits [`9079106`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/9079106) y [`fdad0fd`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/fdad0fd) |
| Revisión y seguridad | Claude: segunda revisión del código. | Cada hallazgo se reprodujo con una entrada. | [`revision_seguridad.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/revision_seguridad.md), commit [`94a07a1`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/94a07a1) |
| Despliegue | Claude: guía de instalación y pipeline (27-11). | Los mismos comandos se ejecutaron en una copia limpia. | [`docs/06_guia_de_despliegue.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/docs/06_guia_de_despliegue.md), [`.github/workflows/ci.yml`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/.github/workflows/ci.yml), [ejecuciones](https://github.com/Jhoanrifaldo/proyecto-seminariooo/actions) |
| Operación | Claude: tabla de fallos y respuestas (27-11). | Se contrastó con los mensajes de error del código. No se ha probado en uso real. | [`docs/07_plan_de_operacion.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/docs/07_plan_de_operacion.md), bitácora entrada 16 |

La bitácora completa está en [`bitacora_ia.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/bitacora_ia.md). Hasta la entrada 15 registra 4 sugerencias aceptadas, 8 aceptadas con cambios y 3 rechazadas.

## 4. Verificación: errores de la IA y cómo se detectaron

### Caso 1. Codificación: error en el límite de 10.000 caracteres

**Qué propuso la IA.** Validar con `codigo.length >= 10000`.

**Error.** El contrato dice que 10.000 caracteres se aceptan. Esa condición los rechazaba.

**Cómo se detectó.** Por prueba: «acepta un código de exactamente 10.000 caracteres» falló y quedaron 7 de 8 en verde.

**Corrección.** Se cambió a `> 10000` sin modificar las pruebas. Commit [`8fb27ec`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/8fb27ec); bitácora entrada 3.

**Reproducción del 27-11.** Al volver a poner `>=` en una copia, el resultado fue:

```
● acepta un código de exactamente 10.000 caracteres (igual al umbral)
Tests: 4 failed, 166 passed, 170 total
```

El commit conserva la versión ya corregida; el error original está descrito en la bitácora.

### Caso 2. Seguridad: la IA no vio una posible fuga de la clave

**Qué propuso la IA.** Una revisión con 8 hallazgos. Ninguno trataba los errores del cliente de IA.

**Error.** Revisión incompleta: un error de red podía mostrar al usuario una URL con la clave (`?key=...`). Además, 3 de sus 8 hallazgos eran falsos positivos.

**Cómo se detectó.** Por revisión manual con la lista de seguridad.

**Corrección.** Mensaje genérico, error original en `error.cause` y clave enviada en cabecera. Hay una prueba con una clave sintética. Commits [`42fe683`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/42fe683) y [`4b59c1f`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/4b59c1f); hallazgo H-05.

### Caso 3. Pruebas: un «rojo» que no probaba nada

**Qué propuso la IA.** Hacer el commit en rojo solo con el archivo de pruebas.

**Error.** Incompleto: Jest fallaba con `Cannot find module` y mostraba `0 total`, así que no se veía qué pruebas fallaban.

**Cómo se detectó.** Leyendo la salida de Jest.

**Corrección.** Un esqueleto que lanza `No implementado`; así se vieron `8 failed, 8 total`. Commit [`9079106`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/9079106); bitácora entrada 2.

### Caso 4. Mantenimiento del código: manejo frágil del tiempo límite

**Qué propuso la IA.** Reconocer el error de tiempo comparando el texto del mensaje.

**Error.** Cambiar la redacción rompía la lógica.

**Cómo se detectó.** Por revisión del código.

**Corrección.** Clase `TiempoAgotadoError` e `instanceof`. Commit [`9c89b71`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/9c89b71); bitácora entrada 9.

### Caso 5. Pruebas: una suite en verde que estaba incompleta

**Qué propuso la IA.** 154 pruebas nuevas que pasaron todas en la primera ejecución.

**Error.** Faltaban casos: al quitar el `trim` previo a la limpieza o dejar sin cancelar el temporizador, ninguna prueba fallaba. Además, una prueba tomaba el valor esperado del propio código y había pruebas redundantes.

**Cómo se detectó.** Introduciendo 33 errores a propósito, uno a la vez, y revisando cada prueba.

**Corrección.** Se agregaron los dos casos, se corrigió una prueba y se descartaron las redundantes. Quedaron 145 nuevas; 31 de 33 errores se detectan y 2 están explicados. Commit [`fdad0fd`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/commit/fdad0fd); [`registro_pruebas.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/registro_pruebas.md), secciones 2 y 3.

### Riesgo conocido que sigue abierto

La validación solo exige que haya un `/**`. En la prueba del 27-11, un cliente falso recibió `const a = 1;` y devolvió `const a = 2;` con un comentario: el sistema **lo aceptó**. Además, el registro de la semana 7 anota que se acepta un `/**` sin cerrar y una frase de charla antes de la cerca. Por ahora el usuario debe revisar las diferencias antes de guardar. La mejora propuesta es comparar la estructura del código antes y después, sin comentarios.

## 5. Calidad, pruebas, seguridad y entrega

| Comprobación (27-11, Node 22) | Resultado |
|---|---|
| `npm test` | 7 archivos, 170 de 170 pruebas aprobadas |
| `npm run lint` | sin avisos |
| `npm run demo` | devuelve el código con un bloque JSDoc de ejemplo |
| `npm audit` | 0 vulnerabilidades (el 14-11 había 6 de severidad baja) |

**Pruebas.** Cubren particiones, valores límite, tablas de decisión, datos sintéticos y abuso: inyección de prompt, nombre de modelo que altera la URL y errores que podrían mostrar la clave.

**Seguridad.** Se encontraron y trataron los hallazgos de [`revision_seguridad.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/revision_seguridad.md). La clave vive en una variable de entorno y `.env` está en `.gitignore`.

**Pipeline.** [`.github/workflows/ci.yml`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/.github/workflows/ci.yml) instala, revisa con el linter, prueba, ejecuta la demo y audita las dependencias de producción. Se agregó el 27-11; su estado se consulta en [Actions](https://github.com/Jhoanrifaldo/proyecto-seminariooo/actions).

**Entrega.** Es una herramienta local. La instalación está en [`docs/06_guia_de_despliegue.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/docs/06_guia_de_despliegue.md) y la operación en [`docs/07_plan_de_operacion.md`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/docs/07_plan_de_operacion.md).

**Límites de lo probado.** Las pruebas usan respuestas simuladas. No hay en el repositorio evidencia de una llamada real a Gemini ni de la vista en VS Code. El modo demo no usa IA y pone un solo comentario al inicio del archivo.

## 6. Decisiones éticas y legales de este proyecto

**Datos personales.** El sistema no tiene usuarios, contraseñas ni base de datos, y no guarda el código. Pero envía a Google todo el archivo: un comentario o un valor de ejemplo puede contener nombres, correos o claves. En Colombia, la Ley 1581 de 2012 exige, entre otros principios, finalidad, autorización y seguridad en el tratamiento de datos personales.

**Condiciones de Gemini.** En los [términos de la API](https://ai.google.dev/terms) vigentes desde el 23 de marzo de 2026, los servicios sin pago permiten a Google usar lo enviado y lo generado para mejorar sus productos, puede haber revisión humana y se pide no enviar información sensible, confidencial o personal.

**Decisión.** Usar solo código sintético o sin datos personales ni secretos. El sistema **no detecta ni bloquea** esos datos: la regla depende del usuario.

**Transparencia.** El README avisa que el código se envía a Google y que el resultado debe revisarse. La CLI todavía no muestra ese aviso al ejecutarse; es una mejora pendiente.

**Sesgo.** No clasifica personas. El riesgo es de calidad desigual: la IA puede acertar menos con nombres en español, poco claros o con estilos poco comunes, e inventar el propósito o el tipo de un parámetro. No se ha medido.

**Responsabilidad.** La IA propone y la persona decide. Quien acepta la documentación responde por revisarla; como autor, respondo por los errores del programa.

**Propiedad intelectual.** El proyecto tiene licencia MIT ([`LICENSE`](https://github.com/Jhoanrifaldo/proyecto-seminariooo/blob/main/LICENSE)). Google indica que no reclama la propiedad del contenido generado, pero el usuario responde por su uso y debe tener derecho a enviar el código que documenta.

**Dilema.** ¿Exigir que la respuesta conserve el código exacto? Protege contra cambios silenciosos, pero rechaza respuestas buenas que solo cambian espacios. Se decidió no hacer la comparación exacta y pedir revisión humana. El costo es el riesgo abierto de la sección 4.

## 7. Aprendizajes y qué haría distinto

- La IA acierta en la estructura general y puede fallar en detalles precisos, como un límite.
- Una prueba escrita antes del código detecta errores que a simple vista parecen correctos.
- Una revisión hecha por IA también se revisa: trajo falsos positivos y omitió un riesgo.
- Trabajar en una rama aparte permite revisar cada cambio antes de integrarlo.

Haría distinto: configurar el pipeline desde la primera semana; probar pronto con Gemini real y en VS Code; comprobar que el código no cambie; y mostrar el aviso de privacidad antes de enviar.

Si la IA usada desapareciera, el código, las pruebas y los documentos seguirían en el repositorio. Para otro proveedor habría que escribir un cliente que cumpla `generar(prompt)`.

## 8. Conclusiones, trabajo pendiente y referencias

HU-01 está implementada y probada con respuestas simuladas. El valor del proceso estuvo en verificar: pruebas, linter y revisión encontraron fallos o vacíos en propuestas de la IA.

**Pendiente:** prueba con Gemini real; medir la métrica en VS Code; validar que el código no cambie; aviso y detección de secretos; API HTTP con autenticación y límite de peticiones.

**Uso de IA en este informe.** Claude redactó el borrador y organizó las diapositivas a partir del repositorio, y ejecutó las comprobaciones fechadas el 27-11. Queda declarado en la entrada 16 de la bitácora.

**Referencias**

- Repositorio del proyecto: <https://github.com/Jhoanrifaldo/proyecto-seminariooo>
- Google. Gemini API Additional Terms of Service: <https://ai.google.dev/terms>
- Colombia. Ley 1581 de 2012: <https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981>
