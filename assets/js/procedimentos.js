/* Popup "Ver detalhes". Funciona em TODAS as páginas: qualquer elemento com data-proc="slug"
   (botão Ver detalhes, pílulas do carrossel, atalhos de "O que você quer mudar?") abre o popup
   na hora, no mesmo lugar, sem trocar de página. Os textos ficam em DATA abaixo. */
(function () {
  if (window.__mbProcs) return; window.__mbProcs = true;
  var cfg = window.SITE_CONFIG || {};
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/js\/procedimentos\.js.*$/, "") : "assets/";

  var DATA = {
    "preenchimento-labial": {
      "title": "Preenchimento Labial",
      "img": "proc-preenchimento-labial.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Bocuda, bora conquistar aquele bocão de milhões? O preenchimento labial com ácido hialurônico ajuda a valorizar o volume, o contorno, a definição e a hidratação dos lábios, respeitando suas características e o resultado que você deseja. Seja uma boquinha delicada ou um bocão poderoso, aqui a gente ama uma BUBU! Entrou gatona, saiu ainda mais bocuda!",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. No preenchimento labial: não beber, fumar e beijar por 3 dias. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica.",
      "q": "Dói?",
      "a": "A gente usa anestesia local, a maioria sente só um desconforto leve."
    },
    "botox": {
      "title": "Botox / Toxina Botulínica",
      "img": "proc-botox.jpg",
      "stats": [
        [
          "Efeito",
          "2 a 4 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Retoque",
          "15 dias"
        ]
      ],
      "ex": "Gatíssima, sabe aquelas linhas que aparecem quando você sorri, franze a testa ou faz cara de brava? O Botox ajuda a suavizar as linhas causadas pela contração muscular, valorizando sua expressão. Três regiões: testa, glabela (entre as sobrancelhas) e pés de galinha (ao redor dos olhos). Retorno após 15 dias, com retoque incluso, caso necessário, sem custo adicional.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: ficar ao menos 1 hora sem abaixar a cabeça e sem deitar completamente; compressa gelada se necessário. O que não fazer: atividade física, álcool e maquiagem por 24h; não tomar sol direto na região até saírem todos os roxinhos; evitar medicamentos do tipo antibiótico, anti-inflamatório e relaxante muscular. O resultado começa em 3 dias e se estabiliza em 15 dias, quando deve haver o retorno à clínica para avaliação, das 10h às 19h. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica.",
      "q": "Vou ficar sem expressão?",
      "a": "Não, a dose é pensada pra suavizar, não pra travar."
    },
    "preenchimento-facial": {
      "title": "Preenchimento Malar",
      "img": "proc-preenchimento-facial.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Deusa, esse é o preenchimento das maçãs do rosto! Ajuda a repor volume e valorizar o contorno facial.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica.",
      "q": "Fica inchado?",
      "a": "Pode inchar um pouco nos 2 primeiros dias, depois volta ao normal."
    },
    "olheiras": {
      "title": "Preenchimento Olheiras",
      "img": "proc-olheiras.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Preenche só a depressão embaixo do olho, com ácido hialurônico. Não é pra todo mundo, por isso a avaliação é importante.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica.",
      "q": "Fica roxo?",
      "a": "Pode ficar um roxinho leve, que some em poucos dias."
    },
    "bigode-chines": {
      "title": "Bigode Chinês",
      "img": "proc-bigode-chines.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Ajuda a suavizar as marcas entre o nariz e a boca, valorizando a expressão do rosto.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica.",
      "q": "Precisa de quantas seringas?",
      "a": "Depende da profundidade, nossa equipe avalia na consulta."
    },
    "bioestimulador": {
      "title": "Bioestimulador de Colágeno",
      "img": "proc-bioestimulador.jpg",
      "stats": [
        [
          "Resultado",
          "Progressivo, em aproximadamente 3 meses"
        ],
        [
          "Duração",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Produto",
          "Hidroxiapatita de cálcio 35% (350mg/ml)"
        ]
      ],
      "ex": "Gatona, se a ideia é cuidar da firmeza e da qualidade da pele, o bioestimulador pode ser uma opção. Ele estimula a produção de colágeno aos poucos.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: massagem por 5 dias, 5 vezes ao dia, por 5 minutos; compressa gelada se necessário. O que não fazer: atividades físicas, álcool e maquiagem por 24h; evitar exposição solar até todos os roxinhos saírem; evitar medicamentos do tipo antibiótico, anti-inflamatório e relaxante muscular. O resultado final do procedimento é com 3 meses. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica.",
      "q": "Quantas sessões?",
      "a": "Geralmente 2 a 3 sessões, com intervalo que nossa equipe define."
    },
    "skinbooster": {
      "title": "Skinbooster",
      "img": "proc-skinbooster.jpg",
      "stats": [
        [
          "Resultado",
          "Progressivo, varia conforme produto e organismo"
        ],
        [
          "Duração",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ]
      ],
      "ex": "Ajuda na hidratação profunda, na textura, na elasticidade e na luminosidade da pele."
    },
    "mb-na-regua": {
      "title": "MB na Régua (Perfiloplastia)",
      "img": "proc-mb-na-regua.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Quer ficar na régua, Grande Goxtosa? A MB na Régua combina três preenchimentos: mento, nariz e boca. Trabalhamos essas regiões em conjunto para valorizar as proporções e a harmonia do seu perfil.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    },
    "harmonizacao-facial-mb": {
      "title": "Harmonização Facial MB",
      "img": "proc-harmonizacao-facial-mb.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Realce a sua beleza de forma completa e personalizada! A Harmonização MB utiliza o ácido hialurônico para equilibrar, definir e valorizar os contornos do seu rosto, respeitando suas características e mantendo a sua naturalidade.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    },
    "laricinha-mb": {
      "title": "Laricinha MB (preenchimento íntimo feminino)",
      "img": "proc-laricinha-mb.jpg",
      "stats": [
        [
          "Planejamento",
          "Individualizado"
        ],
        [
          "Valores",
          "Mediante avaliação"
        ]
      ],
      "ex": "Deusa, o autocuidado também é íntimo! A Laricinha MB é um preenchimento íntimo feminino que busca restaurar o volume dos grandes lábios e valorizar a harmonia estética da região íntima."
    },
    "bumbum-na-nuca-mb": {
      "title": "Bumbum na Nuca MB (harmonização glútea)",
      "img": "proc-bumbum-na-nuca-mb.jpg",
      "stats": [
        [
          "Planejamento",
          "Personalizado"
        ],
        [
          "Valores",
          "Mediante avaliação"
        ]
      ],
      "ex": "Grande gostosa, quer valorizar ainda mais as suas curvas? O Bumbum na Nuca MB é uma harmonização glútea que ajuda a melhorar o volume, o contorno, a projeção e a simetria dos glúteos, respeitando as características do seu corpo."
    },
    "mento": {
      "title": "Mento",
      "img": "proc-mento.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Quer valorizar seu perfil, lindona? O preenchimento do queixo ajuda a melhorar a projeção e a harmonia do rosto.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    },
    "pre-jowls": {
      "title": "Pré-jowls",
      "img": "proc-pre-jowls.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Ajuda a suavizar as depressões ao lado do queixo, valorizando a continuidade do contorno facial.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    },
    "marionete": {
      "title": "Linhas de marionete",
      "img": "proc-marionete.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Sabe aquelas linhas que descem dos cantinhos da boca? O preenchimento pode suavizá-las, dependendo da profundidade.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    },
    "mandibula": {
      "title": "Mandíbula",
      "img": "proc-mandibula.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Gatíssima, quer um contorno facial mais definido e marcante? O preenchimento de mandíbula com ácido hialurônico valoriza os ângulos e o contorno do rosto. O planejamento é personalizado durante a avaliação.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    },
    "nariz": {
      "title": "Nariz (rinomodelação)",
      "img": "proc-nariz.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Deusa, sabe aquele nariz de burguesinha que a gente ama? A rinomodelação com ácido hialurônico ajuda a suavizar irregularidades, valorizar o contorno e a projeção da pontinha do nariz, deixando o perfil mais harmonioso.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Na rinomodelação: curativo com micropore por 3 dias, como passado pela Dra., e evitar o uso de óculos nos próximos 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    },
    "temporas": {
      "title": "Têmporas",
      "img": "proc-temporas.jpg",
      "stats": [
        [
          "Efeito",
          "6 a 12 meses"
        ],
        [
          "Sessão",
          "60 min"
        ],
        [
          "Resultado final",
          "15 dias"
        ]
      ],
      "ex": "Ajuda a repor volume nas laterais da testa, suavizando o contorno e valorizando a harmonia facial.",
      "cu": "O que esperar: dor leve, inchaço e hematomas (roxinhos). O que fazer: compressas frias nas primeiras 72h. O que não fazer: atividades físicas intensas e álcool por 48h; não se expor ao sol até os roxinhos saírem; maquiagem só depois de 24h. O resultado final se estabiliza em média em 15 dias. Qualquer dúvida ou processo não descrito aqui, entre em contato com a clínica."
    }
  };;

  // Ícone de boca para quando a ilustração do procedimento ainda não existe (nunca mostrar imagem quebrada)
  var LIPS = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12.2 6.8 9.2c1.6-1 3-.6 5.2.9 2.2-1.5 3.6-1.9 5.2-.9l4.3 3"/><path d="M2.5 12.2c3.2 1.6 6.4 1.8 9.5 1.8s6.3-.2 9.5-1.8"/><path d="M2.5 12.2c1.8 4.2 5.2 6.8 9.5 6.8s7.7-2.6 9.5-6.8"/></svg>';
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

  var dlg = document.createElement("dialog");
  dlg.className = "proc-dialog";
  dlg.id = "proc-dialog";
  dlg.setAttribute("aria-labelledby", "proc-dialog-title");
  dlg.innerHTML =
    '<button class="proc-dialog-close" type="button" aria-label="Fechar">&times;</button>' +
    '<div class="proc-dialog-inner">' +
      '<img class="photo photo-proc proc-dialog-img" alt="" width="1600" height="1600">' +
      '<div class="img-fallback proc-dialog-fallback" role="img" hidden>' + LIPS + '<span></span></div>' +
      '<h2 class="proc-dialog-title" id="proc-dialog-title"></h2>' +
      '<dl class="stats proc-dialog-stats"></dl>' +
      '<div class="proc-dialog-body"></div>' +
      '<div class="actions">' +
        '<a class="btn btn-primary" target="_blank" rel="noopener">Agendar</a>' +
        '<button class="btn btn-outline" type="button" data-close>Fechar</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector(".proc-dialog-img");
  var fb = dlg.querySelector(".proc-dialog-fallback");
  img.addEventListener("error", function () {
    img.hidden = true;
    fb.querySelector("span").textContent = title.textContent;
    fb.setAttribute("aria-label", "Ilustração em breve: " + title.textContent);
    fb.hidden = false;
  });
  var title = dlg.querySelector(".proc-dialog-title");
  var stats = dlg.querySelector(".proc-dialog-stats");
  var body = dlg.querySelector(".proc-dialog-body");
  dlg.querySelector(".actions .btn-primary").setAttribute("href", cfg.gendo || "#");
  var opener = null;

  function open(slug, from) {
    var d = DATA[slug];
    if (!d) return false;
    img.hidden = false; fb.hidden = true;
    img.src = base + "img/" + d.img;
    img.alt = "Ilustração da área tratada: " + d.title;
    title.textContent = d.title;
    stats.innerHTML = d.stats.map(function (s) { return "<div><dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd></div>"; }).join("");
    body.innerHTML =
      "<h4>Explicação detalhada</h4><p>" + esc(d.ex) + "</p>" +
      (d.cu ? "<h4>Cuidados</h4><p>" + esc(d.cu) + "</p>" : "") +
      (d.q ? "<h4>Principais dúvidas</h4><p><strong>" + esc(d.q) + "</strong> " + esc(d.a) + "</p>" : "");
    opener = from;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    document.documentElement.classList.add("modal-open");
    dlg.scrollTop = 0;
    return true;
  }
  function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }

  function cardFallback(im) {
    if (im.hidden || !im.closest(".proc-card")) return;
    var next = im.nextElementSibling;
    if (next && next.classList.contains("img-fallback")) { im.hidden = true; next.hidden = false; return; }
    var card = im.closest(".proc-card"), h = card.querySelector("h3"), name = h ? h.textContent : "";
    var box = document.createElement("div");
    box.className = "img-fallback"; box.setAttribute("role", "img");
    box.setAttribute("aria-label", "Ilustração em breve: " + name);
    box.innerHTML = LIPS + "<span>" + esc(name) + "</span>";
    im.hidden = true; im.parentNode.insertBefore(box, im.nextSibling);
  }
  document.querySelectorAll(".proc-card img").forEach(function (im) {
    if (im.complete && im.naturalWidth === 0 && im.getAttribute("src")) cardFallback(im);
    im.addEventListener("error", function () { cardFallback(im); });
  });

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-proc]");
    if (t && open(t.getAttribute("data-proc"), t)) e.preventDefault();
  });
  dlg.querySelector(".proc-dialog-close").addEventListener("click", close);
  dlg.querySelector("[data-close]").addEventListener("click", close);
  dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); }); // clicar fora fecha
  dlg.addEventListener("close", function () {
    document.documentElement.classList.remove("modal-open");
    if (opener && opener.focus) opener.focus();
  });
})();
