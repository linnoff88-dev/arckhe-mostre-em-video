# Muéstralo en video · Deja de explicarle todo por escrito a la IA

[![Muéstralo en video: graba la pantalla, explica lo que pasa mientras grabas y dale a la IA un pedido con límites](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-mostre-em-video/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Video: https://www.youtube.com/watch?v=MhneIrpJC4s

## Qué es

Un kit gratis para quienes pierden tiempo explicándole errores por escrito a la IA. Con una IA que puede ver y escuchar videos, como GPT-6.3 Astra, que OpenAI lanzó el 11/12/2026, grabas la pantalla, explicas lo que pasa mientras grabas y preguntas qué apareció en el segundo exacto del error. El kit incluye un guion para grabar el problema, un pedido para enviar junto con el video y una herramienta para armar un «pedido con límites» que indique qué quieres que quede listo, qué no puede tocar la IA y cuándo tiene que detenerse y avisarte. Solo necesitas una IA que acepte videos y un navegador.

## 📖 Guía de uso

Guía completa (página de presentación y paso a paso, sin tecnicismos): **https://linnoff88-dev.github.io/arckhe-mostre-em-video/guia/es/**

Arma tu pedido con límites en el navegador: https://linnoff88-dev.github.io/arckhe-mostre-em-video/kit/

## Empieza pegando este pedido en tu IA (junto con el video)

```text
Te envío un video con el problema. Míralo completo y con sonido.

1. Antes de proponer algo, dime en pocas líneas qué viste y qué escuchaste. Indica en qué segundo ocurrió cada cosa.
2. Dime qué apareció en pantalla en el segundo en que ocurre el problema (el pitido, el aviso, el mensaje que desaparece).
3. Dime qué no pudiste ver o escuchar bien. No adivines. Si tienes dudas, dilo.
4. Solo entonces dime cuáles son las causas, de la más probable a la menos probable, y qué puedo probar para confirmar cada una.
5. No cambies nada en ningún sistema. Si necesitas hacer algún cambio, pídeme permiso y espera a que te diga que sí.
Escribe en lenguaje sencillo.
```

Si la IA va a hacer algún cambio, usa el pedido con límites ([`kit/pedido-com-limite.txt`](kit/pedido-com-limite.txt) o la herramienta para armarlo):

```text
1. Lo que quiero que quede listo: encuentra el error que aparece en este video y corrígelo.
2. Lo que no puedes tocar: trabaja solo en la copia y no borres nada.
3. Cuándo tienes que detenerte y avisarme: detente antes de publicar para que pueda revisar el resultado.
```

## ¿Solo quieres usarlo sin instalar nada?

Abre la herramienta: https://linnoff88-dev.github.io/arckhe-mostre-em-video/kit/. Todo funciona en el navegador y no se envía nada.

## ¿Dónde lo descargo?

El kit consta de archivos de texto y una página, así que no necesitas un instalador. El repositorio está en https://github.com/linnoff88-dev/arckhe-mostre-em-video

## Límites

- Algunas IA aceptan videos con sonido. Comprueba si la tuya lo permite antes de grabar.
- Cuando le falta información, la IA puede responder con seguridad aunque esté adivinando. OpenAI advierte de esto sobre Astra. Por eso el pedido le exige indicar qué vio, en qué segundo y qué no logró ver bien.
- El pedido con límites funciona como una instrucción. Trabaja siempre en una copia. En algunas pruebas, Astra pasó por alto los avisos e hizo más de lo que la persona le pidió.
- Las cifras de Astra que cita la guía vienen del video de ARCKHÉ AI; ARCKHÉ AI no las reprodujo (costo por tarea, índice general y límite de uso). Astra es de pago y sus resultados varían según la medida. En un índice general, Claude Fable 5.2 le lleva menos de un punto de ventaja.

---

## Instalación técnica

Necesitas un navegador. Para ejecutar las pruebas, necesitas Node.js 16 o una versión posterior. Funciona sin conexión a internet y sin clave de API.

```sh
git clone https://github.com/linnoff88-dev/arckhe-mostre-em-video.git
cd mostre-em-video
node kit/teste.js                       # 6 casos do montador
python3 -m http.server 8092 --bind 127.0.0.1
# abra http://127.0.0.1:8092/kit/  (montador)  e  http://127.0.0.1:8092/guia/  (guia)
```

### Archivos

| Archivo | Qué es |
|---|---|
| `kit/index.html` | herramienta para armar el pedido con límites (se abre en el navegador) |
| `kit/montador.js` | la función `montarPedido` (navegador y Node) |
| `kit/teste.js` | 6 pruebas que cubren el pedido completo, una parte faltante, todos los campos vacíos, la parte 3 sin un punto de detención, un pedido con video y las señales de detención |
| `kit/pedido-video.txt` | pedido para enviar junto con el video |
| `kit/pedido-com-limite.txt` | ejemplo listo para usar con las tres partes |
| `kit/roteiro-gravacao.md` | lista de verificación para grabar el problema sin exponer datos |
| `guia/` | guía en PT, `guia/en/` y `guia/es/` |

### Cómo decide la herramienta

- Si falta una de las tres partes, `ok` toma el valor `false` y la herramienta omite el texto. `faltando` indica qué parte falta.
- Si la parte 3 carece de una expresión que indique cuándo detenerse («pare», «antes de», «me chame», «não publique»…), la herramienta muestra un aviso.
- Si el campo de video está lleno, el pedido empieza indicando que se vea el video con sonido y se diga en qué segundo ocurre cada cosa.

## El proceso, de principio a fin

| # | Paso | Comando / dónde | Quién |
|---|---|---|---|
| 1 | El video del monitor (lives7) aporta el tema | video publicado en lives7 | ⚙️ monitor |
| 2 | Decidir si se incorpora a un proyecto existente o se crea uno nuevo | `projeto "<assunto>"` → `projeto/decisao.md` | 🤖 `claude -p` |
| 3 | Escribir y probar el kit | `node kit/teste.js` | 🤖 `claude -p` |
| 4 | Crear la portada, los banners y las fotos | `gerar-capa.cjs`, `gerar-banner.sh` (Codex `image_gen`) | 🤖 `claude -p` |
| 5 | Preparar la guía en PT y las traducciones EN/ES | `novo-guia.py mostre-em-video --monta` / `--idiomas` (`arckhe-traduz`) | 🤖 `claude -p` |
| 6 | Aplicar el control previo y hacer la revisión independiente | `pronto-para-revisar.py`, revisión mediante `claude -p` | 🤖 `claude -p` |
| 7 | Publicar | `git push` → GitHub Pages (Actions) | 🤖 `claude -p` |
| 8 | Vincular el video en la guía | `guia_videos.py vincular <url> mostre-em-video --tipo explicativo` | 🤖 / ⚙️ tarea programada |
| 9 | Actualizar el portal y Telegram | skills `atualiza-portal` y `postar-telegram` | 🤖 `claude -p` |
| 10 | Ajustar el rumbo | conversación con Nei | 🧠 Nei |

Construir desde cero: [PLAYBOOK.es.md](PLAYBOOK.es.md).

---

ARCKHÉ AI · contenido abierto y gratuito · https://arckhe