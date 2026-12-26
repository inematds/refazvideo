# refazvideo — playbook do agente

Você recebe um **pedido** (`PEDIDO.md`, modelo em `modelos/pedido.md`) com **assunto** e **vídeo de referência**
e entrega um vídeo novo, em português, com o avatar e a voz do apresentador (HeyGen), telas reais da
referência e animações. A produção roda no **explicavideos** (`~/projetos/explicavideos`); este projeto
é o método e as ferramentas em volta dele.

Caso real completo: `exemplos/decisions-jev/` (vídeo publicado: https://www.youtube.com/watch?v=O2061m5FG_I).

## Regras que não mudam

- **Sem crédito da fonte** (dono, 08/10/2026: "a gente está construindo tudo e validando"): a fala não cita o autor
  da referência e **nada escrito** no vídeo nem na descrição do YouTube; o takeaway final é a frase-síntese do vídeo.
  Só pôr crédito se o pedido disser explicitamente.
  **Exceção — teste/experimento de outra pessoa** (dono, 23/11/2026, Nate e os 4 modelos do Claude): a fala abre com
  "o influenciador <NOME> fez um vídeo testando… e eu analiso aqui com você". O teste não é nosso; nunca narrá-lo como se fosse.
  **Só vale para TESTE COMPARATIVO de outra pessoa** (ex.: modelos lado a lado), quando o resultado do teste é a notícia.
  Lançamento de produto em que o autor só demonstra (ex.: Nano Banana 3, 08/12/2026, dono: "nao quero q cita o nate, nao tem
  sentido") → **não citar**: fala impessoal ("sites feitos com o X e o Y"), sem "eu fiz". Na dúvida, não cite.
- **Material extra do pedido (artifact, guia, zip, PDF do autor) entra SEMPRE no kit e no guia, sem as fontes**
  (dono, 27/11/2026: "deixar integrado sempre sem as fontes"). É entrada obrigatória, igual à transcrição: ler antes
  do kit; reescrever em PT com as nossas palavras (prompts, regras, números de regra), tirando autor, comunidade,
  marcas de produto, links de desconto, preços, créditos e números/histórias em 1ª pessoa dele; código sem licença
  não se copia (refazer o nosso). Se não abrir na sessão (artifact de outra pessoa), pedir Ctrl+S em
  `<out>/conteudo/` e, se o kit sair antes, o bilhete da fase 2 (`CONTINUAR.md`) manda conferir `<out>/conteudo/`
  e integrar ao kit + guia PT/EN/ES + card "atualizado" no portal. (claude-edita-seu-video: o artifact chegou
  depois e o kit ficou sem ele até o dono perguntar.)
- **O que tinha valor na referência não some (1.13.5, D44, dono 25/12/2026: "como vc nao descartar, se na origem isso tinha
  valor e foi discutindo isso, e a diferenca e grande").** Antes do foco, mapear TODAS as partes da referência em
  `~/projetos/output/<repo>-guia/ORIGEM.json` (tempo, onde entrou no guia, prova). O foco decide ordem e destaque, não o que
  desaparece. Parte só sai se for falsa, repetida ou proibida; com 10% ou mais do vídeo, só com o sim do dono. Comparação de
  3 ou mais itens vira tabela no guia. "Outro projeto cobre" → resumo com link; número duvidoso → conferir ou dizer "não
  confirmado". Trava: `~/projetos/wifi/scripts/cobertura_origem.py <repo>`, chamada pelo `pronto-para-revisar.py`.
  (ia-local-vale-a-pena: um terço do vídeo comparava modelos por máquina, foi para as telas do vídeo e ficou fora do guia.)
- **Foco = o interesse do público, não o que eu consigo provar (1.11.1, D33, dono 28/11/2026: "provar é bom, mas
  isso tem de ser apenas uma parte dos projetos; tem de ter um foco de interesse do público. Quando dou o ângulo,
  temos de focar nisso").** Ordem de quem manda no foco: (1) o `foco:` do pedido, citado; (2) a NOVIDADE da
  referência (o que mudou, o lançamento, o número); (3) só então o meu ângulo, que complementa e nunca substitui.
  A prova (teste, demo, kit) é uma parte do vídeo, não a chamada. No `chamada.json`: `origem: "refazvideo"`,
  `noticia` (1 frase) + `noticia_palavras` (1–3) e, se o pedido tiver `foco:`, `foco` (citado) + `foco_palavras`;
  o `checar_chamada.py` (explicavideos 2.39.15) reprova se essas palavras faltarem no núcleo/manchete, no
  `titulo_youtube` ou na fala até ~25 s. Vale para o 16:9, o short e o kit/guia/portal/Telegram.
  (docker-do-agente, 27/11: a novidade era o "novo Docker" de 19/11 e eu fiz "teste da fronteira/senhas" porque
  era o que eu provava; o dono pegou.)
- **Rosto do apresentador original nunca aparece.** A webcam muda de lugar entre os trechos do vídeo: conferir
  **cada print** e cobrir com `preparar_print.py --cobrir` (modo `linha`, continua o fundo da tela; caixa incluindo a
  sombra). Blur vira mancha; bloco liso fica evidente. Conferir com uma folha dos prints antes do render.
- **Termos técnicos não se traduzem** (API, evidence, choice, refusal…). A fala é PT natural; a tela pode
  manter o print em inglês.
- **HeyGen custa crédito.** Só enviar com o "pode fazer" explícito do dono no momento, gravado em
  `<out>/v1/APROVADO_HEYGEN` (data, blocos, minutos). Pelo **estúdio** (`heygen-studio.mjs`), nunca pela API.
- Nada de API sem autorização explícita (exceto o que o dono liberar). Publicar no YouTube só quando pedido.
- Tetos sempre: `systemd-run --user --scope -p MemoryMax=16G -p MemorySwapMax=0` em render/transcrição.

## Todo refazvideo vira projeto (1.12.4, dono 15/12/2026)

- Nei: "faz o projeto da kodak e liga no refazvideo". Vídeo do refazvideo não termina na fila do x3: vira projeto
  (incluir num que já existe do mesmo assunto, ou novo) + guia PT/EN/ES + card no portal + tópico no Telegram.
- Pedido "só o vídeo" / "sem kit" vale para a sessão de produção: ela não precisa fazer o kit. O projeto sai depois,
  sozinho: o timer `refazvideo-projeto` (a cada 20 min, `~/projetos/wifi/vigia-comum/projeto_conferir.py --vigia
  refazvideo`) pega `<OUT>/x3.json` com o YouTube feito e roda `vigia-comum/projeto.sh` (recibo em
  `<OUT>/projeto/RESULTADO.json`, aviso no v3). Pula a pasta que já tem `embed/` (lote com kit) ou cujo vídeo já está
  no portal.
- Grupo do Telegram, título do post ou outro pedido do Nei para o projeto: escrever em `<OUT>/projeto/instrucoes.md`
  na fase 1 (o timer lê). Primeiro caso: Kodak/microfilme (explica-1DTViEDyv8) → INEMA.INFRA, "Segurança dos seus
  dados por 500 anos".

## Lote com kit: o kit vai ao portal na hora; o vídeo entra depois (1.11.4, dono 09/12/2026)

- **Kit, guia PT/EN/ES, portal e tópico do Telegram NÃO esperam o YouTube.** Assim que o kit passar nos testes, faça o
  guia e publique no portal (`atualiza-portal`) e no Telegram na mesma sessão da fase 1, ou num bilhete próprio
  que não dependa de link. Regra de 05/11: "pode publicar no portal antes e depois atualizar o vídeo nele".
- **Os vídeos entram depois, num bilhete separado (`embed/`)**, um por peça que for saindo da fila do x3:
  embed no guia (3 idiomas), linha "🎬 Vídeo" nos READMEs e o vídeo no quadro de vídeos do portal. Nunca amarrar
  guia/portal à chegada de TODAS as URLs: com o x3, um Short pode ficar dias na fila.
- Caso: lote homografo (confere-link, 08/12). O bilhete `link/` esperava as 3 URLs, o Short do lives3 ficou na fila,
  o vigia desistiu em 8 h e o kit ficou fora do portal, sem guia, até o dono perguntar.

## Shorts do lote: mesmo assunto, gatilho no quadro 0 (1.11.4, dono 09/12/2026)

- **Canal e grupo sem nome no pedido: a sessão acha (1.13.6, dono 26/12/2026: "quando nao cito lives ou cito apenas lives sem
  numero vc deve achar, tambem deve achar os grupos apropriados").** Canal pelo público (`~/projetos/promoavatar/docs/publicos.md`,
  "Público de cada canal"; a lista por tema está em `~/projetos/explicavideos/prompts/bot-ficha.md`), nunca lives1 por falta de número. Grupo pela tabela da
  skill `postar-telegram`. Os dois combinam: projeto feito com IA para usar = lives8 + INEMA.VIBE. Não perguntar; dizer a
  escolha e o motivo na entrega.
- **Todo lote leva também o 9:16 de promoção do projeto, um Short por canal pedido, no MESMO lote (1.12.5, dono
  19/12/2026: "os videos sempre devem ser tambem em 9x16 como promocao do projeto").** Formato não dito ≠ só 16:9;
  o promocional (D38) não fica "para depois dos embeds". Peças 16:9 + Shorts no mesmo `rodar.sh`, um vigia `embed-<canal>s/`
  por Short (`guia_videos.py vincular … --tipo short`). Caso: consultoria-evolucao saiu só com 3 × 16:9.
- Short que promove o vídeo e o kit **fala do MESMO assunto do 16:9, com o nome dele** (ex.: "Ataque homográfico:
  você sabe o que é? O golpe das letras que te enganam"). Ângulo diferente = público diferente, nunca tema diferente.
- O quadro 0 e a 1ª frase dizem o nome do golpe/assunto + o gatilho (pergunta direta, medo de perder dinheiro ou
  curiosidade); o kit entra como "o kit para você conferir o golpe que pode levar o seu dinheiro".
- Reprovado pelo dono: s3 abriu com "Esse link de loja que chegou no seu WhatsApp pode ser falso…" e s4 com
  "Nunca mais deixe alguém entrar no seu cadastro como apple ponto com…" — sem o nome do assunto, a entrada
  não atrai e o s4 fugiu para "cadastro do seu sistema". O 16:9 ("Qual desses dois endereços é falso?") acertou.

## Pastas

`OUT=~/projetos/output/explica-<id-do-video>/` com `src/ frames/ media/ roteiro/ visual/ preview/ v1/ v2/`.

## Três modos: clipes, aula ou viral

- **`modo clipes`** (PADRÃO quando a referência é um explicativo com animações/diagramas — 20/10/2026): o visual do
  nosso vídeo são **os próprios trechos animados da referência**, cortados e sincronizados com a fala PT do Nei.
  Foi o que o dono pediu ao dizer "refazvideo": no ia-crescendo (hhHkaZRwBBU) eu fiz viral com artes novas e telas
  redesenhadas e ele reprovou ("as imagens, os exemplos, as animações, nada disso temos no nosso vídeo").
  Passos (depois do roteiro e do avatar, 1–8):
  1. Texto da referência: primeiro a **legenda do YouTube** (`yt-dlp --skip-download --write-subs --write-auto-subs
     --sub-langs en`); Whisper/Parakeet só sem legenda.
  2. `ferramentas/clipes/rosto_mapa.py src/video.mp4 clips/rosto.json` → trechos com o apresentador em tela cheia
     (fora) e no canto (cobertos).
  3. Folhas de 6 s (`extrair_frames.sh`) + legenda com tempos → para cada deixa da fala PT, o trecho `[ini, fim]` do
     original que mostra a mesma coisa. Escrever `visual/gerar_visual.py` com `c("deixa", ini, fim)` (modelo:
     `exemplos/ia-crescendo/gerar_visual.py`): gera `visual/pt-bNN.json` (shot `media` com `.mp4`) e `clips/lista.json`.
  4. `ferramentas/clipes/cortar.py --src src/video.mp4 --rosto clips/rosto.json --dir clips` → clipes mudos, canto
     coberto com `delogo`, e `clips/folhaNN.jpg` (início/meio/fim de cada um). **Ler as folhas**: nenhum rosto do autor;
     aviso de "tela cheia" em página branca é falso positivo, em rosto é ajustar `ini`.
  5. `build_block.py N --strict` sem avisos (trecho curto congela no último quadro: se acusar > 10 s parado, pôr outro
     trecho na fala seguinte) → render → folha de 16 quadros do final.
  Parte da fala que o original não tem (dicas, CTA) usa telas PT ou statement.
  Caso real: ia-crescendo, 82 trechos, 7min05, https://www.youtube.com/watch?v=Fgfzax3fibo.
- **`modo aula`** (vídeo longo/didático de slides ou quadro branco): o passo a passo abaixo, explicavideos v2 de sempre.
- **`modo viral`** (reel, notícia, número; "refaz esse reel", "de forma viral"): mesma entrada (passos 1–8: baixar,
  fatos, roteiro, 1 gravação HeyGen, v1), mas o visual é o **perfil viral** do explicavideos:
  `"profile_visual": "viral"` na config v2 (16:9 e `-916` com `reel_profile`), peças de tela cheia
  (`capa`, `foto`, `capitulo`, `bignum`, `escala`, `barra`, `carimbo`, `cinetica`, `rosto`, `cta`), troca ≤ 2 s,
  `som_viral.py` (trilha + efeitos locais) e `qa_viral.py` (2.33.12: reprova tela vazia/parada pelo `qa_tecnico.py` e apelo fraco: sem manchete enorme nos 3 primeiros segundos, imagens que não mostram o assunto). Regras e contrato:
  `~/projetos/explicavideos/engine/v2/PADRAO-VIRAL.md`. Molde completo (visual, configs, script):
  `~/projetos/output/explica-DeQDKiBglmh/` (`visual/viral-pt-b01.json`, `piloto_viral.sh`).
  O TeraFab no modo aula foi reprovado ("apresentação muito ruim"); no viral, aprovado.

## Retenção: gancho primeiro, conteúdo depois (1.7.1, dono 13/11/2026)

Caso: os 3 vídeos do /swarm (`~/projetos/output/explica-swarm-*`). O do lives7 e o do lives4 foram publicados e
reprovados: "muito fraca, nem eu consigo ficar assistindo". Refazer a referência em PT não basta. O vídeo precisa
prender a pessoa do primeiro ao último segundo. A pergunta do dono vira o checklist de todo refazvideo:

| Pergunta do dono | Onde entra no vídeo |
|---|---|
| "como vc vai fazer eu ter atenção" | gancho 0–5 s: cena de perda ou número antes/depois, nunca conceito. **Público que já vive o assunto (lives1/4/7, `publico_ja_sabe: sim`): a dor pelo OUTRO LADO** — "pare de perder tokens", "você ainda usa do jeito antigo", "os engenheiros da Anthropic mostraram como…"; cena de dor só com `por_que_dor` (D32, chamada.md §2f). **Vídeo de ferramenta/produto: NÃO** — abre pelo nome do produto + o que é + o maior ganho, depois a lista de benefícios com prova na tela, curto, sem história nem loop (D30, `inema-design/regras/chamada.md` §2e) |
| "o que eu vou ganhar ou perder" | 5–20 s, em "você" |
| "onde está o medo ou a curiosidade" | loop aberto: "no fim eu te conto…" |
| "tem passo a passo que me mantém" | 3 passos numerados no MESMO exemplo ("passo 1 de 3" na tela) |
| "promessas que me retêm até o fim" | promessa pequena entre os passos + a prova com número real + o loop fechado |
| "o CTA me faz querer ser parte da comunidade" | pertencimento: "é isso que a gente faz toda semana no inema ponto club" + catálogo real + pergunta |

**Exceção D30 — vídeo de ferramenta/produto (Nei, 24/11/2026).** "as pessoas querem um produto, e aí a solução; você conta
história no vídeo, eu não acho que isso engaja"; "produtos sempre curto direto sem estórias". Caso OpenBot A/B/C: abriram
com cena ("você começa o dia caçando tarefas") e o crítico castigava o nome do produto como jargão. Em vídeo de produto:
`chamada.json` com `"formato": "produto"` (o crítico lê assim), 1ª frase = nome + o que é + ganho, um benefício por frase
com a tela que prova, sem cena, sem "loop aberto", sem passo a passo longo no short. Capa ≥ 3 s em todo vídeo (o build
avisa). A tabela acima (cena de perda, loop, passos) é para vídeo de ASSUNTO.

O passo 0 passa a ser **pesquisar os ganchos de quem fala do assunto**, antes do roteiro. Levante títulos e a primeira
fala (0–35 s) dos vídeos mais vistos e grave em `$OUT/ganchos/LISTA.md`. Modelo:
`~/projetos/output/explica-gemini-swarm/ganchos/LISTA.md`. Use só número nosso ou oficial, nunca o do concorrente.

Regras de visual e portões: `~/projetos/explicavideos/engine/v2/PADRAO-VIRAL.md`, item "Retenção". Em resumo:
- toda cena com imagem;
- tela de interface ampliada e legível;
- texto animado só sobre imagem;
- avatar em meia tela no gancho;
- crítico abaixo de 7 = reescrever;
- área lisa em mais de metade do vídeo = não publicar.

O arco é o mesmo do rtex (`~/projetos/rtex/README.md`, Decisões), esticado para 2–5 min.

## Na caixa da VPS (inemaccbot-vps-docker, sem GPU) — 1.11.2, dono 07/12/2026

O container `inema-motores` ([inemaccbot-vps-docker](https://github.com/inematds/inemaccbot-vps-docker)) não tem GPU nem o
inemavox; os passos abaixo são os MESMOS, a caixa troca as peças por baixo ("mesmo recurso dos outros motores"):
- `inemavox/baixar_v1.py` e `inemavox/transcrever_v1.py` são os substitutos da caixa (mesma linha de comando e
  mesmas saídas): baixar = yt-dlp; transcrever = Whisper residente `127.0.0.1:7871` (Groq turbo), idioma detectado.
  `--whisper-model` é ignorado. Whisper local na VPS foi descartado (memória).
- O render do explicavideos usa a 7871 sozinho (`EXPLICA_TRANSCRITOR=residente` no container); não mexa no
  `transcriber` do `config-v1.json`.
- Imagem (gancho, ilustração): Codex `image_gen`, nunca flux2-klein/inemaimg (não existem lá).
- YouTube bloqueia a VPS ("not a bot"): vale o `ERRO: YouTube bloqueou a VPS` do prompt do bot e pare.
Como saber que está na caixa: existe `/usr/local/bin/inema-whisper-groq`.

## Passo a passo

1. **Baixar e transcrever a referência** (inemavox):
   `python3 ~/projetos/inemavox/baixar_v1.py --url <URL> --outdir $OUT/src --quality 1080p`
   `python3 ~/projetos/inemavox/transcrever_v1.py --in $OUT/src/video.mp4 --outdir $OUT/src` (motor, modelo e reserva: `INEMA_TRANSCRICAO_*`)
2. **Ver o vídeo**: `ferramentas/extrair_frames.sh $OUT` → folhas `frames/sheet*.jpg` (1 quadro a cada 6 s,
   numerados). Escolher os tempos com telas úteis (slides, demos, tabelas). Aqui já nasce o `ORIGEM.json`: uma linha por parte
   da referência (capítulos do YouTube ajudam), ANTES de escolher o foco do kit e do guia.
3. **Prints**: `ffmpeg -ss <t> -i src/video.mp4 -frames:v 1 media/raw-<t>.png`, depois
   `ferramentas/preparar_print.py` — `--cobrir x,y,w,h` (webcam/rosto) e `--pad` (slide estreito → 2052×1080
   para caber no quadro 1330×700 do shot `media`).
   **Telas refeitas em PT** (quando o dono pedir, ou a referência for quadro branco/slides com texto): copiar
   `ferramentas/telas_pt/` para `$OUT/telas-pt/`, escrever um `NN-<slug>.html` por tela (modelo: `exemplo-*.html`;
   elementos com `data-step` montam em etapas, `data-ate` some depois), `node render.mjs` → `media/pt/NN-<slug>-sK.png`
   (2052×1080, Excalifont com acentos). Conferir numa folha antes do storyboard. Sem print original → sem webcam para cobrir.
   **Destaque = elemento, nunca número no olho (07/12/2026, dono: "quando marca os bots ele marca errado", YGtC8lUZ4gA).**
   Toda tela feita em HTML (inclusive um `render.mjs` próprio da pasta) sai pelo `render.mjs` do kit ou copia o bloco
   dele que grava `<png>.caixas.json`; o alvo do destaque leva `data-caixa="id"` e o visual usa `{"el": "id", "at": …}`.
   Tela em `media/pt|en|es/` com destaque e sem `.caixas.json` vira aviso no `build_block --strict` do explicavideos (2.41.17).
4. **Roteiro** `roteiro/pt.json`: lista de cenas `{chapter,title,kind,labels,takeaway,source,speech,svg:null}`
   (modelo: `exemplos/decisions-jev/roteiro-pt.json`). Reescrever, não traduzir frase a frase. ~150 palavras/min.
   **Re-tese da abertura (1.6.1, D20, dono 12/11/2026: "não adianta estar claro e correto se não chama atenção, não mexe
   na dor ou desejo").** A referência abre do jeito do autor dela (muitas vezes técnico ou de inventário); a abertura do
   refeito é NOSSA. Antes do roteiro, grave `$OUT/chamada.json` (origem, noticia + noticia_palavras, foco + foco_palavras se o pedido tiver `foco:` — D33 acima; publico_ja_sabe, dor_ou_desejo, quem, nucleo, por_que_importa, metodo,
   formato — `fim_da_perda`/`autoridade` são os formatos de quem já sabe do assunto, D32; regra `~/projetos/inema-design/regras/chamada.md`): nos primeiros ~15 s a dor ou o desejo de quem assiste, em
   "você"; com método, o nome dito até ~20 s e no fecho; os termos técnicos ficam no meio, explicados. Fecho: pergunta de
   verdade + "no inema ponto club", nunca "comenta PALAVRA" nem "me pede o link". Portão antes do avatar:
   `python3 ~/projetos/explicavideos/engine/v2/checar_chamada.py $OUT --roteiro $OUT/roteiro/pt.json --sem-titulo` → `chamada ok`.
   O título do YouTube sai do `nucleo`, sem contagem de inventário.
   Atenção (não só forma): `python3 ~/projetos/explicavideos/engine/v2/critico_chamada.py $OUT --roteiro $OUT/roteiro/pt.json`
   (explicavideos 2.42.19, dono 12/12/2026: só ENGANO barra — afirma o que a fala desmente, promete o que não entrega ou foge
   do pedido). Antes, grave o texto do pedido e o canal em `$OUT/pedido.json` (`{"pedido": "…", "canais": ["livesN"]}`).
   `chamada engana` → corrija o trecho apontado; 3 versões barradas = PARA e leva ao dono. Passou com sugestões → aplique o
   `melhorar` no máximo UMA vez, se deixa a abertura mais clara ou forte; não reescreva por causa da nota.
   `labels`: **≤ 4 em `kind: compare`, ≤ 5 nas demais**, curtos. Fecha com CTA "inema ponto club".
4b. **Folha de material por cena (1.10.1, dono 28/11/2026: "faça eles, documenta em lição e vamos rodar novamente").**
   Antes do storyboard e do avatar, uma tabela em `$OUT/material.md`: cena → o que a fala promete → o arquivo que MOSTRA
   isso de verdade (print, clipe cortado, render, clipe feito com código, tela do kit). Cena de prova/resultado/demo
   precisa de arquivo real e forte, não de card de código nem de ilustração genérica. Faltou → PRODUZA ANTES de escrever
   o `CONTINUAR.md` (render curto, clipe three.js, print novo, imagem Codex marcada como ilustração). A fase 2 não cria
   material que não está aqui. Liste os arquivos reais em `$OUT/media/material.json`
   (`{"itens":[{"arquivo":"<nome>","real":true}]}`): sem ele o `checar_material` não mede o real.
   (filme-blender lives4, 28/11: a prova era um robô cinza de rodas soltas e os estilos eram só imagens paradas; o
   vigia tentou 2 vezes, nota 6 e 6, porque o que faltava era material, não montagem.)
5. **Prévia para o dono**: storyboard (cena → fala → prints). Esperar o "pode fazer".
6. **Config explicavideos**: copiar `modelos/config-v1.json` e `modelos/config-v2.json` para
   `~/projetos/explicavideos/examples/<id>.json` e `<id>-v2.json` (trocar `<ID>`, `<OUT>`, `whisper_prompt`
   com nomes e termos). `python3 explica.py --config examples/<id>.json prepare` (o env EXPLICAVIDEOS_CONFIG é ignorado pelo explica.py) → `v1/blocos/`.
   Se o `prepare` recusar ("Generation started…"), rodar `engine/prepare.py` **e** `engine/build_scene_templates.py` (sem os templates o render v1 falha com `templates/pt/scene-01.html` ausente).
7. **HeyGen pelo estúdio** (após APROVADO_HEYGEN), por bloco, com Xvfb `:99` no ar:
   `DISPLAY=:99 node engine/heygen-studio.mjs --titulo <TÍTULO> --fala-arquivo $OUT/v1/blocos/pt-bNN.txt --perfil ~/.cache/inemaccbot/perfil-heygen --template TEMPLATE-AVATAR16`
   Gravar o id (`create-v4/<id>` do log) no `manifest.json` (`status: submitted`, `via: estudio`).
   Baixar: `ferramentas/baixa_blocos.sh $OUT` (espera até 2 h por bloco; HeyGen fica em 0% um bom tempo e depois anda).
8. **Render v1** (sincroniza avatar e fala; não suba `submit`, `monitor` nem `publish`):
   unidades `render` (`engine/produce_blocks.py`) e `assemble` (`engine/wait_assembly.py`) via `systemd-run`
   (comando exato em `exemplos/decisions-jev/COMANDOS.md`). Pronto quando existir `v1/verification/assembled-pt.json`.
   Falha em `v1/verification/production.json` → corrigir, zerar a chave e subir o render de novo.
9. **Visual v2** `visual/pt-bNN.json` (contrato em `~/projetos/explicavideos/engine/v2/AUTHORING.md`; modelo em
   `exemplos/decisions-jev/`). Cada `at` é um trecho literal de 1–5 palavras da fala daquela cena; repetido → `"trecho#2"`.
   Trocar o visual a cada ≤ 10 s. Ilustração: `media` com `calm: true` (dissolve, imagem inteira) e re-enquadramento da mesma imagem com `cont`+`from`, zoom ≤ 1,25 (o Nei reprovou choque e close que corta texto, 09/10). `label` de `media` **≤ 40 caracteres**.
   **Abertura obrigatória:** cena 1 começa com shot `hook` em `"at": "@start"` (imagem de impacto gerada pelo Codex `image_gen`; se falhar, parar e avisar
   + promessa de 3–6 palavras) e, na frase "neste vídeo eu explico…", uma grade-prévia do conteúdo com um quadro "no fim: …"
   (gatilho de atenção). O roteiro de fala deve anunciar o que vem logo no começo.
   Validar: `ferramentas/validar_visual.py $OUT/roteiro/pt.json $OUT/visual/pt-b*.json` → `OK`.
   **Mesma imagem no máximo 6 vezes** (voltando depois de outra; re-enquadrar seguido não conta): o
   `checar_material visual` reprova 7+ (explicavideos 2.38.15).
10. **Render v2**: `setup_output.py` → copiar `visual/*.json` para `v2/visual-v2/` → `build_block.py N --strict`
    (zero warnings) → **portões antes do render (explicavideos 2.38.15):**
    `python3 ~/projetos/explicavideos/engine/v2/checar_material.py visual $OUT/v2` → `visual ok` e
    `python3 ~/projetos/explicavideos/engine/v2/qa_viral.py --previa=$OUT/v2/final/pt-b01 --pasta=$OUT` → "prévia APROVADA"
    (~1 min, mesma régua do QA final; reprovou → troque as imagens fracas que ele lista e rode de novo; nota que não sobe
    = falta material: volte ao 4b) → `run_lane.sh 1 2 …` → `assemble_languages.py`. Final: `v2/final/<id>-pt.mp4`.
    No `CONTINUAR.md` da fase 2, escreva esses dois comandos e diga que material ela pode produzir sozinha (com teto).
11. **Conferir quadros** (folha de 11 quadros espalhados) antes de entregar: rosto alheio, texto cortado, sobreposição.
12. **Entregar**: bot v3 (`ferramentas/enviar_bot_v3.mjs`, ≤ 49 MB → cópia 720p) e/ou YouTube
    (`~/projetos/yt-pubx/yt-pubx publicar … --dry-run`, olhar thumb, publicar com `--plano`).

## Armadilhas já vistas (ver `LICOES.md`)

CUDA OOM no Whisper do v1 (repetir), `compare` com 6–7 labels estoura o quadro, label longo encosta na
legenda, blur do rosto vira mancha, cue que aparece duas vezes na cena casa com a primeira.
