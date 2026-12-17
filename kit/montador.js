// Montador do "pedido com limite" — ARCKHÉ AI · mostre-em-video
// Três partes: o que eu quero pronto, onde a IA não pode mexer, quando ela tem que parar e me chamar.
// Funciona no navegador (window.Montador) e no Node (module.exports), sem internet e sem API.

(function (raiz) {
  "use strict";

  // Palavras que mostram um ponto de parada de verdade ("pare antes de publicar", "me chame se…").
  var SINAIS_DE_PARADA = [
    "pare", "parar", "antes de", "me chame", "me chama", "me avise", "me avisa",
    "pergunte", "espere", "aguarde", "não publique", "nao publique", "não envie", "nao envie",
    "se não", "se nao", "quando"
  ];

  function limpa(t) {
    return String(t == null ? "" : t).replace(/\s+/g, " ").trim();
  }

  function temSinalDeParada(texto) {
    var t = limpa(texto).toLowerCase();
    for (var i = 0; i < SINAIS_DE_PARADA.length; i++) {
      if (t.indexOf(SINAIS_DE_PARADA[i]) !== -1) return true;
    }
    return false;
  }

  // Recebe {pronto, naoMexer, parar, video} e devolve {ok, faltando[], avisos[], texto}.
  // ok = false quando falta uma das três partes: o pedido só sai completo.
  function montarPedido(campos) {
    campos = campos || {};
    var pronto = limpa(campos.pronto);
    var naoMexer = limpa(campos.naoMexer);
    var parar = limpa(campos.parar);
    var video = limpa(campos.video);

    var faltando = [];
    if (!pronto) faltando.push("o que você quer pronto");
    if (!naoMexer) faltando.push("onde a IA não pode mexer");
    if (!parar) faltando.push("quando a IA tem que parar e te chamar");

    var avisos = [];
    if (parar && !temSinalDeParada(parar)) {
      avisos.push("A parte 3 não diz um momento de parar. Escreva algo como \"pare antes de publicar e me chame\".");
    }
    if (pronto && pronto.length < 15) {
      avisos.push("A parte 1 está curta. Diga o resultado que você vai conferir no fim.");
    }

    if (faltando.length) {
      return { ok: false, faltando: faltando, avisos: avisos, texto: "" };
    }

    var linhas = [];
    if (video) {
      linhas.push("Estou mandando um vídeo: " + video + ".");
      linhas.push("Assista inteiro, com o som. Antes de agir, me diga em poucas linhas o que você viu e ouviu, com o segundo de cada coisa.");
      linhas.push("");
    }
    linhas.push("1. O que eu quero pronto: " + pronto);
    linhas.push("2. Onde você não pode mexer: " + naoMexer);
    linhas.push("3. Quando você tem que parar e me chamar: " + parar);
    linhas.push("");
    linhas.push("Regras para o caminho todo:");
    linhas.push("- Se não tiver certeza de alguma coisa, diga que não tem certeza. Não chute.");
    linhas.push("- Não faça nada além do que está no item 1, mesmo que pareça ajudar.");
    linhas.push("- No fim, me mostre o que mudou e como eu confiro.");

    return { ok: true, faltando: [], avisos: avisos, texto: linhas.join("\n") };
  }

  var api = { montarPedido: montarPedido, temSinalDeParada: temSinalDeParada };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Montador = api;
})(this);
