# Histórico de alterações — site Maria Bocuda

Entradas em ordem cronológica. Nunca apagar entradas antigas; só acrescentar no final.

---

## 2026-12-08 — Fotos da Gabi na home e chat no desktop

**Pedido:** trocar a foto da seção "Muito prazer, somos a Maria Bocuda!" pela `gabi-fachada.jpg`; colocar a `dra-gabi.jpg` em cima do texto da seção "Conheça a mulher por trás da Maria Bocuda!"; no desktop, deixar o chat no canto inferior direito, no lugar do balão do WhatsApp.

**Arquivos alterados:**
- `index.html`
- `assets/css/components.css` (só a regra de desktop do `.chat`)

**O que ficou pronto:**
- Seção 2 ("Muito prazer"): `gabi-fachada.jpg`, alt "Dra. Gabi Almeida na frente da clínica Maria Bocuda", 917×1600, classe `photo photo-wide`.
- Seção 3 ("Conheça a mulher…"): `dra-gabi.jpg` inserida antes do cartão rosa. Nenhum texto mudou.
- Seção da clínica ("A Mansão das Grandes Goxtosas!"): continua com `clinica-recepcao.jpg`.
- Chat no desktop: `right:22px; bottom:22px`, 360×520, mesma posição do balão do WhatsApp. No celular continua acima da barra de 3 botões.

**O que NÃO foi feito e por quê:**
- O enquadramento da `gabi-fachada.jpg` não foi corrigido. A foto é em pé (917×1600) e a classe `photo-wide` corta em 16:10 perto do topo, então aparecia só a placa e a Gabi ficava de fora. O pedido era manter a classe, então não mexi no CSS.

**Pendências / opções oferecidas:**
- Enquadramento da foto da fachada:
  - **Opção A:** manter o quadro deitado e descer o recorte para mostrar a Gabi da cintura para cima. A placa sai do quadro.
  - **Opção B:** mostrar a foto em pé, sem corte, com placa e Gabi inteiras. A seção fica bem mais alta.
  - Recomendação: B, porque mostra a placa e a Gabi juntas.

---

## 2026-12-08 — Rodapé com CEP, CNPJ e nome completo (+ durações)

**Pedido:** no rodapé das 5 páginas, colocar o endereço com Tatuapé e CEP, o CNPJ e o nome completo da responsável técnica, e atualizar o endereço do cartão em `contato.html`. Na mesma rodada, trocar "A CONFIRMAR" por "6 a 12 meses" em Preenchimento Olheiras, Bioestimulador e Skinbooster.

**Arquivos alterados:**
- `index.html`, `sobre.html`, `como-funciona.html`, `contato.html`, `procedimentos/index.html`
- `assets/js/procedimentos.js`

**O que ficou pronto:**
- Endereço: "Rua Almirante Calheiros, 71 – Tatuapé, São Paulo, SP – CEP 03066-070" (rodapé das 5 páginas e cartão de endereço do Contato).
- CNPJ: "CNPJ: 60.673.212/0001-61".
- Responsável técnica: "Dra. Gabriela Monteiro de Almeida".
- Durações: Olheiras (Efeito), Bioestimulador (Duração) e Skinbooster (Duração) agora são "6 a 12 meses", no card e no popup. Nenhum "A CONFIRMAR" sobrou nesses 3.

**O que NÃO foi feito e por quê:**
- Nada ficou de fora.
- No Contato o CEP aparece 2 vezes (cartão de endereço e rodapé), porque as duas trocas foram pedidas.

**Pendências / opções oferecidas:** nenhuma.

---

## 2026-12-08 — Foto da fachada em 4:5 e registro da responsável técnica

**Pedido:** trocar a classe da `gabi-fachada.jpg` para `photo-portrait`; no rodapé, colocar "CRBM 53792" no lugar de "confirmar registro com o cliente".

**Arquivos alterados:**
- `index.html`, `sobre.html`, `como-funciona.html`, `contato.html`, `procedimentos/index.html`

**O que ficou pronto:**
- Classe da foto da fachada: `photo photo-portrait`.
- Rodapé das 5 páginas: "Responsável Técnica: Dra. Gabriela Monteiro de Almeida - CRBM 53792".

**O que NÃO foi feito e por quê:**
- A foto ainda cortava um pouco em cima (começo de "MARIA") e embaixo (pés). O quadro `photo-portrait` é 4:5 e a foto era mais alta (perto de 9:16). Resolver exigia CSS, e o pedido era só a classe.

**Pendências / opções oferecidas:**
- Liberar a proporção dessa foto com uma linha de CSS, ou limitar a altura dela no desktop.
- Recomendação: deixar a foto na proporção original e limitar a altura no desktop.

---

## 2026-12-08 — Foto da fachada sem corte, rodapé sem a linha do Instagram, alinhamento dos cards

**Pedido:**
1. Ajustar o `img` da fachada para o arquivo novo já cortado em 4:5 (917×1146).
2. Tirar a linha "Instagram: @mariabocudasp" das informações do rodapé, mantendo "Siga a gente".
3. Colocar 22px entre a foto e o cartão rosa da seção "Muito prazer".
4. Alinhar Efeito/Sessão e Ver detalhes em todos os cards de procedimento.
5. Dar espaço ao botão "Ver todos os procedimentos".

**Arquivos alterados:**
- `index.html`, `sobre.html`, `como-funciona.html`, `contato.html`, `procedimentos/index.html`
- `assets/css/pages.css`

**O que ficou pronto:**
- Foto da fachada com `width="917" height="1146"`: placa inteira, Gabi até a cintura, sem corte no topo. **Resolve a pendência do enquadramento (opções A/B) das entradas anteriores.**
- Linha do Instagram removida do rodapé nas 5 páginas. Os botões Instagram e TikTok de "Siga a gente" continuam.
- 22px entre a foto e o cartão rosa, nos dois temas, no celular e no desktop.
- Cards de procedimento:
  - Descrição limitada a 3 linhas com reticências. O texto completo continua no popup.
  - Em 2 e 3 colunas, as partes do card ficam alinhadas com as dos vizinhos (subgrid). Efeito/Sessão e Ver detalhes ficam na mesma altura em todas as linhas.
  - Testado em 360, 768, 1024 e 1280px, nos temas claro e escuro.
- Botão "Ver todos os procedimentos" com 32px acima e 48px abaixo, centralizado.

**O que NÃO foi feito e por quê:**
- Nada ficou de fora.
- O pedido dizia "4 trocas", mas listava 5. Fiz as 5.

**Pendências / opções oferecidas:** nenhuma.

---

## 2026-12-08 14:37 — Criação do CLAUDE.md e deste histórico

**Pedido:** criar `CLAUDE.md` com a regra fixa de registrar cada alteração aqui e listar as decisões pendentes no fim de cada resposta; criar este arquivo com as alterações da sessão.

**Arquivos alterados:**
- `CLAUDE.md` (novo)
- `HISTORICO-ALTERACOES.md` (novo)

**O que ficou pronto:**
- Os dois arquivos, na raiz do projeto.
- A regra vale a partir desta conversa.

**O que NÃO foi feito e por quê:**
- As entradas acima não têm hora exata, porque foram feitas antes de existir este histórico. A data é a de hoje.
- Não registrei as alterações mais antigas da sessão (visual dos prints, cartões rosa, corações etc.). O pedido listava só estas.

**Pendências / opções oferecidas:**
- Nenhuma pendência aberta sobre o site.
- A dúvida do enquadramento da foto da fachada (opções A/B) já foi resolvida pela foto nova em 4:5.

---

## 2026-12-08 15:01 — Hero igual nos dois temas e escala única de espaçamento

**Pedido:**
1. O título do hero ("Oi, Grande Gostosa!") deve aparecer igual nos dois temas, numa linha só no desktop.
2. Revisar e unificar os espaçamentos do site inteiro (entre seções, cartão → grade, grade → botão, botão → próxima seção), nos dois temas, em 360, 768 e 1280px. Só CSS.

**Arquivos alterados:**
- `assets/css/base.css`
- `assets/css/components.css`
- `assets/css/pages.css`

**O que ficou pronto:**
- **Causa da diferença entre os temas:** várias regras de forma e espaçamento valiam só no tema claro: título em negrito, padding das seções 44/64 no claro contra 48/72 no escuro, hero centralizado no celular, cantos dos cards, fotos, mapa e popup. Elas passaram a valer nos dois temas. Só as cores e as sombras continuam separadas por tema.
- **Título do hero:**
  - Mesmo peso, tamanho e alinhamento nos dois temas.
  - A partir de 1024px fica numa linha só, com fonte entre 42,5px (1024px) e 47px (1280px ou mais).
  - Em 768px e no celular quebra em 2 linhas, igual nos dois temas.
- **Escala única de espaçamento**, igual nos dois temas e em todas as larguras:
  - Seção: 44px em cima e embaixo no celular, 64px a partir de 768px. Vale também para o hero e para as aberturas de página.
  - Foto → cartão: 22px. No celular, Clínica e Sala estavam com 50px (espaço da grade mais a margem) e foram corrigidas.
  - Cartão de texto → próximo bloco na mesma seção: 32px. Isso tirou o cartão de introdução de Procedimentos de cima da grade.
  - Blocos de botão (Ver todos, linhas de botões grandes, botões dentro dos cartões, botões do hero): 32px acima e 48px abaixo. Quando o botão é o último item de um cartão, fica com 32px acima e o padding do cartão embaixo.
  - A Chamada final tinha uma regra própria de 26px acima do botão. Foi removida.
- **Testes:**
  - Medição automática nas 5 páginas, em 360, 768, 1024, 1280 e 1440px: claro e escuro deram valores idênticos nas 25 combinações.
  - Teste de estouro: 0 problemas.
  - Teste dos corações e boquinhas de fundo: 0 problemas.

**O que NÃO foi feito e por quê:**
- Os botões que ficam no fim de um cartão não ganharam 48px embaixo. Ficaria um vão grande dentro do cartão; no lugar, o espaço embaixo é o padding do próprio cartão.
- Os botões "Ver detalhes" dentro dos cards de procedimento não mudaram. Eles fazem parte do alinhamento interno do card, feito no passo anterior.
- O título do hero não fica numa linha em 768px. A coluna ali tem 322px e a fonte ficaria pequena demais. O pedido aceitava a quebra fora do desktop, desde que igual nos dois temas, e está igual.
- Nenhum HTML, texto, link, imagem ou foto mudou.

**Pendências / opções oferecidas:**
- Confirmar se os botões no fim dos cartões devem mesmo ter o padding do cartão embaixo, e não 48px.
  - Recomendação: manter o padding do cartão.

---

## 2026-12-08 15:28 — Cuidados (pós-procedimento) no popup e textos de MB na Régua e Harmonização MB

**Pedido:**
- Trocar o campo "cu" (Cuidados) dos 6 procedimentos originais pelos textos de pós-procedimento passados.
- Acrescentar "cu" em Mento, Pré-jowls, Linhas de marionete, Mandíbula, Têmporas, MB na Régua, Harmonização Facial MB e Nariz. O Nariz leva a frase da rinomodelação.
- Trocar o "ex" e o texto do card de MB na Régua e de Harmonização Facial MB, acrescentando "Resultado final: Em média, 15 dias".
- Deixar Skinbooster, Laricinha MB e Bumbum na Nuca MB sem "cu".
- Apagar o comentário TODO das imagens.

**Arquivos alterados:**
- `assets/js/procedimentos.js`
- `index.html` e `procedimentos/index.html` (só os cards de MB na Régua e Harmonização Facial MB)

**O que ficou pronto:**
- **Textos de cuidados (copiados exatamente como passados):**
  - Preenchimento Labial: texto do ácido hialurônico com a frase do lábio.
  - Botox: texto próprio.
  - Bioestimulador: texto próprio.
  - Facial/Malar, Olheiras, Bigode Chinês, Mento, Pré-jowls, Linhas de marionete, Mandíbula, Têmporas, MB na Régua e Harmonização MB: texto do ácido hialurônico.
  - Nariz: texto do ácido hialurônico mais a frase da rinomodelação, antes da frase de contato com a clínica.
- **Quantos têm cuidados:** 14 procedimentos têm o campo "cu". Skinbooster, Laricinha MB e Bumbum na Nuca MB continuam sem ele.
- **MB na Régua e Harmonização MB:** o "ex" novo e o mesmo texto no card (home e página Procedimentos), mais o dado "Resultado final: Em média, 15 dias" no card e no popup.
- **TODO:** o comentário sobre as imagens que não existiam foi apagado.
- **Inalterados:** os campos "q" e "a", títulos e imagens. Conferido por script.
- **Testes:**
  - Os popups abrem com a seção "Cuidados" nos procedimentos que têm o texto e sem ela nos 3 que não têm.
  - Os cards continuam alinhados em 360, 768, 1024 e 1280px, nos dois temas, mesmo com o terceiro dado nesses 2 cards.
  - Teste de estouro: 0 problemas.

**O que NÃO foi feito e por quê:**
- A pasta `files/pos-procedimento` não existe no projeto, e não achei nenhum PDF de pós-procedimento no computador. Usei só os textos do pedido, sem inventar nada. Eles batem com o pós-procedimento do "Maria_Bocuda_Guia_Final_Site.pdf" que li antes.
- O bloco de dados do `procedimentos.js` foi regravado de forma automática. Por isso o recuo (espaços) dessas linhas mudou, mas nenhum conteúdo fora do pedido mudou.

**Pendências / opções oferecidas:**
- Colocar os 3 PDFs em `files/pos-procedimento` para eu poder conferir os textos com o original.
- Os textos de "Explicação detalhada" e "Principais dúvidas" dos 6 procedimentos originais ainda são os textos temporários escritos no começo do projeto. Exemplo: "Dói? A gente usa anestesia local…".
  - Recomendação: trocar pelos textos do Guia do Gabriel, ou apagar as dúvidas, como foi feito nos 11 novos.

---

## 2026-12-08 15:54 — Explicações do Guia em 7 procedimentos, seção "Antes de vir" e remoção dos TODOs

**Pedido:**
- Trocar o campo "ex" (e o texto do card) de 7 procedimentos pelos textos do Maria_Bocuda_Guia_Final_Site.pdf: Preenchimento Labial, Botox, Preenchimento Facial / Malar, Bigode Chinês, Bioestimulador, Bumbum na Nuca MB e Laricinha MB.
- Acrescentar a seção "Antes de vir" em Como funciona.
- Apagar os comentários TODO das imagens em index.html e procedimentos/index.html.

**Arquivos alterados:**
- `assets/js/procedimentos.js`
- `index.html` e `procedimentos/index.html` (só o texto dos 7 cards e os comentários TODO)
- `como-funciona.html`

**O que ficou pronto:**
- Os 7 textos novos, exatamente como passados e conferidos com o Guia. O popup e o card mostram o mesmo texto: conferido no navegador nos 7, na home e na página Procedimentos.
- No card a descrição continua limitada a 3 linhas. O texto inteiro aparece no popup.
- Os campos "q", "a", "cu", dados, títulos e imagens não mudaram. Conferido por script.
- Seção "Antes de vir" em Como funciona, com o texto pedido, no mesmo formato de cartão com ícone da página. Ordem dos títulos: Como agendar? > Antes de vir > Precisou cancelar ou reagendar? > Bora remarcar > Ficou com alguma dúvida.
- Os 22 comentários TODO (11 por arquivo) foram apagados.
- Testes:
  - Cards alinhados em 360, 768, 1024 e 1280px, nos dois temas.
  - Teste de estouro: 0 problemas.

**O que NÃO foi feito e por quê:**
- **Posição de "Antes de vir":** entrou depois dos 4 passos e também depois dos cartões "Atendimento a menores de 18 anos" / "Duração do atendimento" e do botão "QUERO SER UMA BOCUDA!", com o divisor de boquinha antes. Logo abaixo do passo 4, o título ficaria colado no cartão, e corrigir isso exigiria CSS, que não estava liberado.
- **Preenchimento Olheiras:** não foi trocado. Não estava no pedido e o Guia não tem texto para ele.
- **CSS:** nenhuma alteração.

**Pendências / opções oferecidas:**
- **Posição de "Antes de vir":** se preferir logo abaixo do passo 4, preciso de 1 linha de CSS para o espaço acima do título. Recomendação: manter onde está.
- **Textos temporários em "Principais dúvidas":** os 6 procedimentos originais ainda têm as perguntas e respostas temporárias do começo do projeto. Recomendação: apagar ou trocar por textos do Guia.
- **Explicação do Preenchimento Olheiras:** ainda é o texto temporário do começo do projeto.

---

## 2026-12-09 15:51 — Plaquinha no logo, nome Malar, produto do Bioestimulador, 3ª coluna nos cards e aviso no rodapé

**Pedido:** 7 mudanças:
1. Logo com plaquinha no header.
2. "Preenchimento Facial / Malar" passa a "Preenchimento Malar" (só o nome visível).
3. Botão "Tirar olheira" vira "Suavizar olheiras".
4. Produto do Bioestimulador no popup.
5. Skinbooster sem mudanças.
6. Cards de preenchedores com 3 colunas.
7. Aviso no rodapé, sem formas de pagamento.

**Arquivos alterados:**
- `index.html`, `sobre.html`, `como-funciona.html`, `contato.html`, `procedimentos/index.html`
- `assets/js/procedimentos.js`
- `assets/css/components.css`

**O que ficou pronto:**
1. **Plaquinha do logo:**
   - O arquivo do logo é o mesmo. Ele ganhou um quadro rosa claro com cantos arredondados, friso interno, borda sutil e sombra leve, no estilo da placa da fachada.
   - Igual nos dois temas. O header continua com 64px, e a plaquinha mede 139×50px.
   - Conferido em 360, 768 e 1280px nas 5 páginas: não encosta nos botões do header.
2. **Malar:**
   - O título no popup, o h3 e o alt do card (home e página Procedimentos) e a pílula da barra (5 páginas) agora dizem "Preenchimento Malar".
   - O slug, o nome do arquivo da imagem e os links não mudaram.
3. **Botão:** "Suavizar olheiras", com o mesmo destino e o mesmo `data-proc="olheiras"`. Os outros 4 botões não mudaram.
4. **Bioestimulador:** o popup mostra o dado "Produto: Hidroxiapatita de cálcio 35% (350mg/ml)", com o texto exato. Resultado, Duração, Sessão, descrição e cuidados não mudaram. O card da página também não mudou.
5. **Skinbooster:** nada mudou (conferido por script).
6. **Cards com 3 colunas:**
   - 10 procedimentos ganharam "Resultado final: 15 dias" no card e no popup: Preenchimento Labial, Malar, Olheiras, Bigode Chinês, Mento, Pré-jowls, Linhas de marionete, Mandíbula, Nariz e Têmporas.
   - Botox ganhou "Retoque: 15 dias".
   - MB na Régua e Harmonização Facial MB passaram de "Em média, 15 dias" para "15 dias".
   - Efeito, Sessão e os textos de cuidados não mudaram.
   - Conferido: cards alinhados em 360, 768, 1024 e 1280px, nos dois temas, e popups dos 15 procedimentos testados.
7. **Aviso no rodapé:** a frase pedida está nas 5 páginas, logo abaixo da linha da responsável técnica. Nenhuma forma de pagamento foi adicionada. O aviso usa um pequeno estilo próprio (letra menor e espaço acima) no `components.css`.
- Testes: teste de estouro com 0 problemas.

**O que NÃO foi feito e por quê:**
- **Formas de pagamento:** não foram acrescentadas, porque o Gabriel não confirmou quais a clínica aceita.
- **Fórmula do Skinbooster:** não entrou em lugar nenhum, porque o Gabriel pediu só o nome.
- **Imagem do logo:** não foi trocada, como pedido.

**Pendências / opções oferecidas:**
- **Formas de pagamento no rodapé:** aguardando o Gabriel confirmar quais a clínica aceita. Recomendação: só adicionar depois da confirmação por escrito.
- **Subtítulo do logo:** o texto "Dra. Gabi Almeida" do logo é branco e fica sobre o rosa da plaquinha. Está legível, mas com pouco contraste.
  - Recomendação: se quiser mais contraste, trocar por uma versão do logo com o subtítulo escuro.
- **Pendências antigas:**
  - Perguntas e respostas temporárias de 6 procedimentos.
  - Explicação do Preenchimento Olheiras.
  - Botões no fim dos cartões.

---

## 2026-12-09 16:21 — "a Gabi" vira "nossa equipe" em 4 textos

**Pedido:** trocar "a Gabi" por "nossa equipe" em 4 textos: o resumo de Como funciona na home, a resposta da dúvida do Bigode Chinês, a resposta da dúvida do Bioestimulador e a meta description de `como-funciona.html`.

**Arquivos alterados:**
- `index.html`
- `como-funciona.html`
- `assets/js/procedimentos.js`

**O que ficou pronto:**
- **Home, Como funciona:** "…nossa equipe avalia e tira suas dúvidas, e aí você agenda com calma. Sem pressão e sem enrolação."
- **Bigode Chinês, campo "a":** "Depende da profundidade, nossa equipe avalia na consulta."
- **Bioestimulador, campo "a":** "Geralmente 2 a 3 sessões, com intervalo que nossa equipe define."
- **Meta description de Como funciona:** "…Simples, sem enrolação e com nossa equipe te explicando tudo."
- Cada frase antiga existia uma vez só e foi trocada por inteiro. O \`procedimentos.js\` continua sem erro.
- Conferido que o texto antigo não sobrou em nenhum arquivo.

**O que NÃO foi feito e por quê:**
- Não mexi nos trechos que o pedido mandou manter:
  - "Quem é a Gabi" em \`sobre.html\`
  - a apresentação da fundadora na home ("Muito prazer, eu sou a Dra. Gabi Almeida…")
  - a assinatura e o botão "Conheça a Dra. Gabi"
  - o rodapé da Responsável Técnica (obrigação legal)
  - os textos \`alt\` das fotos e do logo
- A meta description de \`sobre.html\` também cita a Dra. Gabi Almeida e ficou como está. Isso não estava na lista de trocas.

**Pendências / opções oferecidas:** nenhuma nova. As pendências antigas continuam abertas (formas de pagamento no rodapé, perguntas e respostas temporárias, explicação do Preenchimento Olheiras, botões no fim dos cartões).


## 2026-12-09 17:25 — Plaquinha real da marca no logo; plaquinha em CSS removida

**O que foi pedido:** usar o `logo-maria-bocuda.png` (plaquinha real, 2600x1067, já substituído na pasta), remover a plaquinha feita em CSS e ajustar os atributos do logo no header.

**Arquivos alterados:**
- `assets/css/components.css`
- `index.html`, `sobre.html`, `como-funciona.html`, `contato.html`, `procedimentos/index.html`

**O que ficou pronto:**
- Removida por completo a regra `.site-header .brand:has(.brand-logo)` (fundo rosa, borda, friso interno e sombra) e o comentário dela.
- Mantido `.site-header .brand-logo` com `height:42px` e `width:auto`.
- Nas 5 páginas, o logo do header agora tem `width="107" height="44"` (antes 124x44). Nada mais mudou no header.

**O que NÃO foi feito e por quê:**
- Não gerei nem editei imagem; usei só o arquivo que já estava na pasta.
- Não abri o site no navegador para conferir a altura de 64px do header nos dois temas. A mudança só tira padding e borda do logo, então o header não deve crescer, mas não testei.
- Não mexi em outros arquivos, textos ou imagens. A regra `.brand-logo{height:44px}` em `pages.css` ficou como estava, porque o pedido era só `components.css`; no header ela é sobrescrita pelos 42px.

**Pendências / opções:**
- Recomendo conferir o header em 360px, claro e escuro, quando você olhar o site.
- As pendências antigas continuam abertas (formas de pagamento no rodapé, perguntas e respostas temporárias, explicação do Preenchimento Olheiras, botões no fim dos cartões).


## 2026-12-09 — Sobre: textos completos do Gabriel e foto da fachada

**O que foi pedido:** em `sobre.html`, restaurar os textos completos de "Nossa história" e da seção da Gabi (novo título "Conheça a mulher por trás da Maria Bocuda!") e colocar `gabi-fachada.jpg` como primeira foto da página.

**Arquivos alterados:**
- `sobre.html`

**O que ficou pronto:**
- "Nossa história" com os 7 parágrafos enviados, sem mudar palavra.
- Título trocado e os 7 blocos de texto da Gabi, com a assinatura "Com carinho, / Dra. Gabi Almeida" num bloco só.
- Foto da fachada com a classe, o `alt` e as medidas pedidas.
- A antiga seção única virou duas seções iguais, uma depois da outra: fachada + "Nossa história" e `dra-gabi.jpg` + "Conheça a mulher...". Sem isso, três itens quebrariam as duas colunas no tablet e no computador. A tag da `dra-gabi.jpg` não mudou.
- Testado no Edge em 360, 768 e 1280px, claro e escuro: sem rolagem horizontal, header com 64px (confere também a troca do logo) e as duas fotos carregando.

**O que NÃO foi feito e por quê:**
- Não mexi na meta description, nos valores, em "A clínica por dentro", no rodapé nem em outros arquivos, como pedido.
- Não testei em celular de verdade.

**Pendências / opções:**
- As duas fotos ficam à esquerda no tablet e no computador. Opção: alternar (a da Gabi à direita). Recomendo manter como está, a menos que você prefira alternar.
- As pendências antigas continuam abertas (formas de pagamento no rodapé, perguntas e respostas temporárias, explicação do Preenchimento Olheiras, botões no fim dos cartões, meta description de `sobre.html` citando a Dra. Gabi).
