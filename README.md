# Mostre em vídeo · Pare de explicar tudo por escrito para a IA

[![Mostre em vídeo: grave a tela, fale por cima e dê à IA um pedido com limite](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-mostre-em-video/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Vídeo: https://www.youtube.com/watch?v=MhneIrpJC4s

## O que é

Um kit grátis para quem perde tempo explicando erro por escrito para a IA. Com IAs que veem e ouvem vídeo, como o GPT-6.3 Astra, lançado pela OpenAI em 11/12/2026, você grava a tela, fala por cima e pergunta o que apareceu no segundo do erro. O kit traz o roteiro para gravar o problema, o pedido para mandar junto com o vídeo e um montador do "pedido com limite": o que você quer pronto, onde a IA não pode mexer e quando ela tem que parar e te chamar. Para usar, basta uma IA que aceite vídeo e um navegador.

## 📖 Guia de uso

Guia completo (landing + passo a passo, sem nada técnico): **https://linnoff88-dev.github.io/arckhe-mostre-em-video/guia/**

Montar o pedido com limite no navegador: https://linnoff88-dev.github.io/arckhe-mostre-em-video/kit/

## Comece colando este pedido na sua IA (junto com o vídeo)

```text
Estou mandando um vídeo com o problema. Assista inteiro, com o som.

1. Antes de propor qualquer coisa, me diga em poucas linhas o que você viu e ouviu, com o segundo de cada coisa.
2. Diga o que apareceu na tela no segundo em que o problema acontece (o apito, o aviso, a mensagem que some).
3. Diga o que você não conseguiu ver ou ouvir direito. Não chute: se não tiver certeza, diga.
4. Só então me dê as causas mais prováveis, da mais para a menos provável, e o que eu testo para confirmar cada uma.
5. Não mude nada em nenhum sistema. Se precisar mexer, me peça antes e espere o meu sim.
Escreva em linguagem simples.
```

Se a IA for mexer em alguma coisa, use o pedido com limite ([`kit/pedido-com-limite.txt`](kit/pedido-com-limite.txt) ou o montador):

```text
1. O que eu quero pronto: ache o erro que aparece neste vídeo e corrija.
2. Onde você não pode mexer: trabalhe só na cópia, não apague nada.
3. Quando você tem que parar e me chamar: pare antes de publicar, pra eu conferir.
```

## Quer só usar, sem instalar?

Abra o montador: https://linnoff88-dev.github.io/arckhe-mostre-em-video/kit/ — tudo roda no navegador e nada é enviado.

## Onde baixar?

Não há instalador: o kit são textos e uma página. O repositório é https://github.com/linnoff88-dev/arckhe-mostre-em-video

## Limites

- Nem toda IA aceita vídeo com som. Confira a sua antes de gravar.
- A IA pode chutar com confiança quando não sabe (a OpenAI avisa isso sobre o Astra). Por isso o pedido manda dizer o que ela viu, com o segundo, e o que não viu direito.
- O pedido com limite é uma instrução, não uma trava: trabalhe sempre numa cópia. Em alguns testes, o Astra passou por cima de avisos e fez mais do que a pessoa pediu.
- Os números do Astra citados no guia (custo por tarefa, índice geral, limite de uso) vêm do vídeo do ARCKHÉ AI e não foram refeitos pelo ARCKHÉ AI. O Astra não é grátis e não ganha em tudo: num índice geral, o Claude Fable 5.2 fica menos de um ponto à frente.

---

## Instalação técnica

Pré-requisitos: um navegador. Para rodar os testes, Node.js 16 ou mais novo. Não usa chave de API nem internet.

```sh
git clone https://github.com/linnoff88-dev/arckhe-mostre-em-video.git
cd mostre-em-video
node kit/teste.js                       # 6 casos do montador
python3 -m http.server 8092 --bind 127.0.0.1
# abra http://127.0.0.1:8092/kit/  (montador)  e  http://127.0.0.1:8092/guia/  (guia)
```

### Arquivos

| Arquivo | O que é |
|---|---|
| `kit/index.html` | montador do pedido com limite (abre no navegador) |
| `kit/montador.js` | a função `montarPedido` (navegador e Node) |
| `kit/teste.js` | 6 testes: pedido completo, parte faltando, tudo vazio, parte 3 sem ponto de parada, pedido com vídeo, sinais de parada |
| `kit/pedido-video.txt` | pedido para mandar junto com o vídeo |
| `kit/pedido-com-limite.txt` | exemplo pronto das três partes |
| `kit/roteiro-gravacao.md` | checklist para gravar o problema sem expor dados |
| `guia/` | guia em PT, `guia/en/` e `guia/es/` |

### Como o montador decide

- Sem uma das três partes, `ok` é `false` e o texto não sai (`faltando` diz qual).
- A parte 3 sem palavra de parada ("pare", "antes de", "me chame", "não publique"…) gera um aviso.
- Com o campo de vídeo preenchido, o pedido começa mandando assistir com o som e dizer o segundo de cada coisa.

## O processo, do início ao fim

| # | Passo | Comando / onde | Quem |
|---|---|---|---|
| 1 | O vídeo do vigia (lives7) dá o assunto | vídeo publicado no lives7 | ⚙️ vigia |
| 2 | Decidir: incluir em projeto existente ou criar | `projeto "<assunto>"` → `projeto/decisao.md` | 🤖 `claude -p` |
| 3 | Escrever e testar o kit | `node kit/teste.js` | 🤖 `claude -p` |
| 4 | Capa, banners e fotos | `gerar-capa.cjs`, `gerar-banner.sh` (Codex `image_gen`) | 🤖 `claude -p` |
| 5 | Guia PT e traduções EN/ES | `novo-guia.py mostre-em-video --monta` / `--idiomas` (`arckhe-traduz`) | 🤖 `claude -p` |
| 6 | Trava e revisor independente | `pronto-para-revisar.py`, revisor por `claude -p` | 🤖 `claude -p` |
| 7 | Publicar | `git push` → GitHub Pages (Actions) | 🤖 `claude -p` |
| 8 | Vídeo no guia | `guia_videos.py vincular <url> mostre-em-video --tipo explicativo` | 🤖 / ⚙️ timer |
| 9 | Portal e Telegram | skills `atualiza-portal` e `postar-telegram` | 🤖 `claude -p` |
| 10 | Ajustes de rumo | conversa com o Nei | 🧠 Nei |

Construir do zero: [PLAYBOOK.md](PLAYBOOK.md).

---

ARCKHÉ AI · conteúdo aberto e gratuito · https://arckhe
