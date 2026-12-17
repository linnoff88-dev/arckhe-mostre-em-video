# Show It on Video · Stop explaining everything to AI in writing

[![Show It on Video: record your screen, talk through it, and give AI a prompt with clear limits](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-mostre-em-video/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Video: https://www.youtube.com/watch?v=MhneIrpJC4s

## What it is

A free kit for anyone who spends too much time explaining errors to AI in writing. With an AI that can see and hear video, such as GPT-6.3 Astra, released by OpenAI on 11/12/2026, you can record your screen, talk through what’s happening, and ask what appeared at the exact second the error occurred. The kit includes a recording checklist, a prompt to send with the video, and a prompt builder for setting clear limits on what you want done, what the AI must leave alone, and when it must stop and check with you. All you need is an AI that accepts video and a browser.

## 📖 User guide

Full guide (landing page and step-by-step instructions, with no technical setup): **https://linnoff88-dev.github.io/arckhe-mostre-em-video/guia/en/**

Build a prompt with clear limits in your browser: https://linnoff88-dev.github.io/arckhe-mostre-em-video/kit/

## Start by pasting this prompt into your AI (along with the video)

```text
I'm sending a video that shows the problem. Watch the whole thing with the sound on.

1. Before suggesting anything, tell me in a few lines what you saw and heard, with the timestamp in seconds for each observation.
2. Tell me what was on the screen at the exact second the problem occurred (look for the beep, the warning, or the message that disappears).
3. Tell me what you couldn't see or hear clearly. Don't guess. If you're unsure, say so.
4. Only then list the most likely causes, from most to least likely, and tell me what to test to confirm each one.
5. Don't change anything on any system. If you need to make a change, ask me first and wait for me to say yes.
Use plain language.
```

If the AI will be making changes, use a prompt with clear limits ([`kit/pedido-com-limite.txt`](kit/pedido-com-limite.txt) or the prompt builder):

```text
1. What I want done: find the error shown in this video and fix it.
2. What you must leave alone: work only on the copy, and don't delete anything.
3. When you must stop and check with me: stop before publishing so I can review it.
```

## Want to use it without installing anything?

Open the prompt builder at https://linnoff88-dev.github.io/arckhe-mostre-em-video/kit/ — everything runs in your browser and no data is sent.

## Where can I download it?

There’s no installer. The kit consists of text files and a web page. The repository is https://github.com/linnoff88-dev/arckhe-mostre-em-video

## Limitations

- Some AIs don’t accept video with sound. Check yours before recording.
- The AI can guess confidently when it’s unsure, as OpenAI warns about Astra. The prompt asks it to report what it saw, with timestamps, and say what it couldn’t see clearly.
- A prompt can state your limits, so always work on a copy. In some tests, Astra ignored warnings and went beyond what the person asked for.
- The Astra figures cited in the guide come from the ARCKHÉ AI video; ARCKHÉ AI did not reproduce them (cost per task, overall benchmark score, usage limit). Astra costs money and trails Claude Fable 5.2 by less than a point on one overall benchmark.

---

## Technical setup

All you need is a browser. Running the tests requires Node.js 16 or later. The kit runs without an API key or internet access.

```sh
git clone https://github.com/linnoff88-dev/arckhe-mostre-em-video.git
cd mostre-em-video
node kit/teste.js                       # 6 casos do montador
python3 -m http.server 8092 --bind 127.0.0.1
# abra http://127.0.0.1:8092/kit/  (montador)  e  http://127.0.0.1:8092/guia/  (guia)
```

### Files

| File | What it is |
|---|---|
| `kit/index.html` | Prompt builder for setting clear limits (opens in the browser) |
| `kit/montador.js` | The `montarPedido` function (browser and Node) |
| `kit/teste.js` | 6 tests covering a complete prompt, a missing part, all fields empty, part 3 without a stopping point, a prompt with video, and stop cues |
| `kit/pedido-video.txt` | Prompt to send with the video |
| `kit/pedido-com-limite.txt` | Ready-to-use example with all three parts |
| `kit/roteiro-gravacao.md` | Checklist for recording the problem without exposing data |
| `guia/` | Portuguese guide, `guia/en/`, and `guia/es/` |

### How the prompt builder works

- If any of the three parts is missing, `ok` is `false` and the builder generates no text (`faltando` identifies the missing part).
- If part 3 has no phrase telling the AI when to stop (“pare” [stop], “antes de” [before], “me chame” [check with me], “não publique” [don’t publish]…), the builder shows a warning.
- When the video field is filled in, the prompt starts by asking the AI to watch with the sound on and give a timestamp in seconds for each observation.

## The process, start to finish

| # | Step | Command / location | Who |
|---|---|---|---|
| 1 | The monitoring script picks up a video from lives7 that provides the topic | video published on lives7 | ⚙️ Monitoring script |
| 2 | Decide whether to add it to an existing project or start a new one | `projeto "<assunto>"` → `projeto/decisao.md` | 🤖 `claude -p` |
| 3 | Write and test the kit | `node kit/teste.js` | 🤖 `claude -p` |
| 4 | Create the cover, banners, and photos | `gerar-capa.cjs`, `gerar-banner.sh` (Codex `image_gen`) | 🤖 `claude -p` |
| 5 | Create the PT guide and EN/ES translations | `novo-guia.py mostre-em-video --monta` / `--idiomas` (`arckhe-traduz`) | 🤖 `claude -p` |
| 6 | Check readiness and run an independent review | `pronto-para-revisar.py`, reviewer via `claude -p` | 🤖 `claude -p` |
| 7 | Publish | `git push` → GitHub Pages (Actions) | 🤖 `claude -p` |
| 8 | Add the video to the guide | `guia_videos.py vincular <url> mostre-em-video --tipo explicativo` | 🤖 / ⚙️ Timer |
| 9 | Update the portal and Telegram | `atualiza-portal` and `postar-telegram` skills | 🤖 `claude -p` |
| 10 | Adjust the direction | Discuss with Nei | 🧠 Nei |

Build from scratch: [PLAYBOOK.en.md](PLAYBOOK.en.md).

---

ARCKHÉ AI · free and open content · https://arckhe