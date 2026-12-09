| 2026-11-26 | Suno Visuals: rg fora do PATH no systemd passou por falso negativo na checagem do portal | Validar a disponibilidade do comando no ambiente do serviço e tratar código 127 como falha, não como ausência da entrada |
| 2026-11-24 | OpenBot A2: produção V1 falhou por templates de cena ausentes | Gerar build_scene_templates com config de A2; preservar production.json e liberar só pt-b01 para retomada, mantendo o ID HeyGen |
| 2026-11-24 | Acabamento da fase 1 OpenBot colocava prova sobre a capa aos 1,45 s; thumb inicial V2 só dizia OPENBOT GRÁTIS | V2 sustenta a arte até a deixa validada e mede os pixels no MP4; acrescentado o benefício na thumb pelo image_gen |
| 2026-11-24 | Recibo OpenBot A usou ID x3 presumido na legenda | Usar somente o ID retornado por enviar-arquivo; legenda da msg 712 corrigida para item 3856, sem reenviar |
| 2026-11-16 | Três amostras por clipe não capturaram rosto dentro de revisao/seguranca/negocio | Conferir todos os quadros do clipe ou escolher intervalo contínuo sem rosto, inclusive transições internas; miniatura automática do YouTube é mais um portão visual |
# Lições (mais recente no topo)

| data | o que quebrou | proteção |
|---|---|---|
| 2026-11-28 | Rodada 2 do filme-blender 16:9: o mesmo .mp4 em frases seguidas reinicia o clipe a cada shot (o robô "entra" de novo) e o qa_tecnico leu como tremida 3× | clipe uma vez e, nas frases seguintes, o último quadro dele como .jpg; render seguinte passou no técnico |
| 2026-11-28 | filme-blender lives4: 16:9 e 9:16 com nota 6 no QA de apelo nas 2 tentativas do vigia; a prova era um robô cinza de rodas soltas, os estilos eram só imagens paradas e um card voltou 9 vezes. Faltava MATERIAL, e o vigia só podia remontar | 4b folha de material por cena + `media/material.json` antes do CONTINUAR; `checar_material visual` (imagem que volta 7+ reprova) e `qa_viral --previa` (apelo antes do render, ~1 min) no passo 10 (explicavideos 2.38.15); vigia para quando a nota não sobe e lista o material que falta |
| 2026-11-24 | OpenBot: 360p apresentado como 1080p e a seleção do organizador sumia no meio do recorte | Medir as duas fontes com ffprobe, usar as faixas 1080p, inspecionar todos os quadros e segurar o último quadro útil antes da transição |
| 2026-11-22 | Shorts empresas-pagam-ia: no modo observar o crítico saiu com sucesso mesmo com 6/10 | Aplicada a nota do JSON em cada canal: três rodadas registradas e parada D29 antes do estúdio nos dois |
| 2026-11-20 | Retranscrição automática de gap recuperou só um ponto e perdeu uma cena | Retranscrever janela com contexto anterior/posterior e mesclar timestamps; A recuperou 114 palavras e alinhamento 0,987 |
| 2026-11-20 | Shell de envio do lote terminou com 143 entre dois canais | Verificar os IDs já gravados e supervisionar a sequência pelo systemd sem reenviar o primeiro avatar |
| 2026-11-20 | Na chamada do engenheiro de campo, salário depois do exemplo travava a escada nos dois formatos | Dizer quem contrata e o teto da vaga oficial na segunda frase antes da identificação. Escada passou em A e B na terceira rodada; só a manchete ficou como sugestão D29 |
| 2026-11-20 | Engenheiro de campo prometia explicar a remuneração e só dizia “salários de topo” na primeira rodada | Congelar a faixa da vaga oficial assim que o kit a verificar e responder no corpo e no fecho. A pergunta paga passou na segunda rodada; escada ainda reprovou |
| 2026-11-19 | rtex-vigia "fim do capitalismo": eu mandei pôr a imagem "FIM DO CAPITALISMO" no meio (~50 s) e abrir com gancho genérico; Nei: "não vende", a imagem com texto forte é o melhor e devia abrir o vídeo | Quadro 0 = imagem com a tese em letra enorme (ex.: em cima "A IA vai tirar teu salário, mas não tuas contas", embaixo grande "FIM DO CAPITALISMO"); o pedido de imagem-manchete do Nei vai para a abertura, nunca para o meio |
| 2026-11-19 | Helper de envio v3 esperava inemav3bot, bot configurado passou a inemav3xbot | Conferir getMe antes do upload e exigir ID 9272262058 mais username atual em cópia local; não afrouxar guarda |
| 2026-11-19 | Estimativa do estúdio era 214 s, avatar final veio com 160 s | Medir duração final; para roteiro intacto, escalar voz, avatar, legendas embutidas e SRT juntos e normalizar novamente antes da fila |
| 2026-11-19 | O corte vertical do quadro deitado da Lia deixou sobras do título no rodapé dos cartões | Extrair o retrato acima da tarja antes de compor a ficha e conferir a tela com a letra em tamanho de leitura |
| 2026-11-19 | Roteiro do kit cita medição real | Revisar o kit e congelar medida.json antes de enviar o avatar; narrar só números estáveis e reconferir descrição/telas antes de publicar |
| 2026-11-19 | codex exec para image_gen pode ficar preso no stdin | Passar prompt como argumento e usar < /dev/null; copiar a arte gerada para o destino e olhar antes de publicar |
| 2026-11-19 | AAC elevou true peak após normalizar; assert exato reprovou −1,49 ante alvo −1,5 | Alvo do filtro −1,8 dBTP; conferir valor medido (−14,15 LUFS/−1,49 dBTP), avaliar pico na precisão de 0,1 dB do alvo |
| 2026-11-19 | Clipes menores que o shot ficavam vazios no snapshot; frases statement cruzavam a troca de imagem | Prolongar o último quadro dos clipes em cópias e usar media com rótulo curto; conferir 54 snapshots a cada 4 s |
| 2026-11-18 | Rodapé padrão insere nome pessoal mesmo em vídeo que exige tela sem nomes | Sobrescrever pip-tag no acabamento local para INEMA e olhar quadro zero em resolução cheia |
| 2026-11-18 | @start só é aceito em hook/capa; shots media internos bloquearam B/C | Nas cenas internas usar a primeira frase falada como deixa e validar build --strict antes de renderizar |
| 2026-11-15 | V2 não viral deixou áudio UI em-18,67LUFS, fora do alvo | Normalização final em2passadas também no modo clipes; medição confirmou-14,31LUFS e-1,87dBTP |
| 2026-11-15 | Snapshot tinha capa em0s mas o render HyperFrames veio com3quadros vazios no início | No arquivo de entrega, trim3quadros+tpadclone3 do primeiro quadro completo, áudio preservado; conferir quadro0doMP4 |
| 2026-11-15 | Clone isolado do portal falhou no smudge de um MP4 legado ausente | GIT_LFS_SKIP_SMUDGE=1 no checkout isolado; não alterar os legados e servir novos vídeos por release |
| 2026-11-15 | Check final UI acusou MontBlack sem @font-face no CSS de acabamento inline | Declarar @font-face no próprio index e usar nome entre aspas; check passou com0erros/0avisos |
| 2026-11-15 | Trava de render ficou presa a um upload alheio mesmo com GPU livre | Nosso runner usa gpu-fila vaga1 e16G; não segurar mutex adicional durante esperas/publicação |
| 2026-11-15 | Snapshot UI mostrou rótulo21st.dev antes de ele aparecer e home com banner pago durante CTA grátis | Rótulo genérico de catálogo e recorte real da seção de cursos/projetos; conferir snapshots antes do renderfinal |
| 2026-11-15 | Capa UI gerou símbolo azul fictício junto do nome INEMA no formulário ilustrado | Edição image_gen removeu o símbolo e trocou por “Sua marca”; pedir sem logos inventados desde o prompt |
| 2026-11-15 | Nei corrigiu o plano de enviar o mesmo short a lives1 e lives3: “sempre conteudo difernete” | Cada canal recebe peça própria: gancho, ângulo, fala/trecho e visual distintos; título diferente não basta |
| 2026-11-15 | Crítico do short UI deu6 porque o recorte antecipou nomes técnicos aos primeiros15s | Reaproveitar a abertura inteira até a promessa visual (45 palavras); segunda rodada7, cinco sim |
| 2026-11-15 | Três clipes UI pegaram o rosto do autor na transição (84s,125s,228s) | Conferir início/meio/fim e dar folga nos limites: especialistas86s, cmdk até124,1s, efeitos230s |
| 2026-11-15 | Roteiro UI bibliotecas recebeu nota 6 por catálogo e jargão | Explicar biblioteca como caixa de peças, mostrar opções extras sem listar na fala; crítico 8 e cinco sim |
| 2026-11-15 | Legenda en de zsCGS-Yzjnw retornou HTTP 429 | Faixa en-orig baixou; tentar original antes de transcrever |
| 2026-11-15 | Redirecionamento relativo src/download.log falhou ao executar inemavox com cwd próprio | Usar caminho absoluto do OUT também para os logs |
| 2026-11-07 | Webcam coberta com `delogo` deixou quadrado cinza em página branca/laranja; `drawbox` com a cor medida saiu em tom diferente (conversão de cor) | `cortar.py --preencher`: fundo liso → faixa de 8 px do próprio fundo esticada sobre a caixa (cor idêntica); senão delogo. Caixa com folga para a sombra da webcam |
| 2026-10-24 | 9:16 viral com peças do explicativo cortou à direita; `foco` de diagrama cortou nó da borda | 9:16 de explicativo: config v2 + `aspect 9:16` sem viral; diagrama com nó em x ≤ 0,2 ou ≥ 0,8 sem `foco`; rótulo do núcleo curto |
| 2026-10-20 | ia-crescendo: "refazvideo" virou vídeo viral com artes novas e telas redesenhadas; nada das animações e exemplos do original (dono reprovou) + 15 min transcrevendo na CPU com legenda do YT disponível | `modo clipes` como padrão para referência animada: trechos do próprio original (`ferramentas/clipes/`); texto pela legenda do YouTube primeiro |
| 2026-10-12 | Imagens do Codex saindo amareladas/sépia (REA sem travas: amarelo 22–40 no 16:9, 23–53 no r7e) — prompts pediam "paleta âmbar", "luz dourada", objetos dourados | Prompt de imagem com luz neutra e uma cor de destaque (âmbar só no texto desenhado); depois de gerar, `ferramentas/cor_neutra.py corrigir media/*.png` |
| 2026-10-12 | Viral (REA na prática): tela de terminal em fundo liso reprovou o `qa_viral` (> 40% de blocos lisos); `foto` com `titulo` sobre imagem com texto grande cobriu legenda e carimbos; carimbo longo em y 0,16 bateu na faixa do topo | Terminal desenhado = janela `rgba(13,17,23,.74)` sobre foto escurecida (medir liso ≤ 0,36 com zoom 1,25 antes do render); `foto` sobre imagem com texto: sem `titulo` nem `tag`; carimbo em y 0,16 só com até ~14 caracteres |
| 2026-10-08 | Vídeo AI harness entregue sem gancho: frame 0 era a 1ª tela comum e não havia prévia do que vem ("faltou gancho viral no frame 0 e gatilho de atenção") | Cena 1 SEMPRE abre com shot `hook` em `@start` (imagem de impacto flux2-klein + promessa de 3–6 palavras) e, na frase "neste vídeo…", uma grade-prévia do conteúdo com "no fim: …" (open loop); `validar_visual.py` aceita `@start` |
| 2026-10-07 | Texto em PT sai ~25% mais comprido e quebrava/vazava das caixas desenhadas para o inglês | `fit()` em `telas_pt/base.js` + aviso VAZA no `render.mjs`; conferir folha antes do storyboard |
| 2026-10-07 | `montar_storyboard.py`/modelo só aceitam tempos do original e trazem textos do caso decisions-jev | Para telas PT, copiar o modelo para `$OUT/preview/` e trocar título, termos e legendas |
| 2026-10-07 | Rosto do autor apareceu a partir de 4 min: a webcam estava no canto SUPERIOR nos prints 453/471 e eu cobri o inferior (mesma caixa para todos) | Localizar a webcam em cada print (folha de recortes do canto) e usar a caixa certa por print |
| 2026-10-07 | Bloco liso sobre a webcam ficou evidente ("escondeu, mas ficou claro") | `--modo linha`: cada linha recebe a cor mais comum da faixa à esquerda, continuando o fundo |
| 2026-10-07 | Blur (boxblur) na webcam do apresentador original virou mancha rosa visível no print | Cobrir com retângulo liso da cor do fundo (`preparar_print.py --cobrir`) |
| 2026-10-07 | v2: `label` de shot `media` com 42–48 caracteres sobrepôs a legenda da fala (`content_overlap`) | `label` ≤ 40 caracteres (39–40 passaram) (checado em `validar_visual.py`) |
| 2026-10-07 | v1: cenas `compare` com 6–7 `labels` estouraram o quadro no `hyperframes check` | `labels` ≤ 4 em `compare`, ≤ 5 nas demais (checado em `validar_visual.py`) |
| 2026-10-07 | v1: CUDA out of memory no Whisper local (GPU dividida); `produce_blocks.py` marca `failed` e não repete | Zerar a chave em `production.json` e subir o render de novo |
| 2026-10-07 | `build_block --strict` avisou 10–11 s sem mudança visual | Acrescentar highlight/statement com cue no meio do trecho |
| 2026-10-07 | Cue "e a Decisions API" existia 2× na cena e casou com a primeira (antes do shot) | Usar trecho único ou `"trecho#2"` |
| 2026-10-07 | HeyGen ficou ~1 h em 0% e depois terminou em minutos; o 2º bloco só começa depois do 1º | Esperar (baixador com até 2 h por bloco); não reenviar |

| 2026-11-15 | Conferência Telegram quebrou em raw_text=None da mensagem de criação do tópico | Normalizar para string vazia antes do join; leitura do tópico e MENU passou com14mensagens | infra |

| 2026-11-15 | Turbopack recusou dependências por symlink em clone isolado do portal | next build --webpack passou com dependências existentes, sem reinstalar nem tocar clone compartilhado | infra |

| 2026-11-15 | Preparação B usou cwd errado e prepare.py não tem --help; proteção de manifesto impediu substituição | Usar OUT absoluto e EXPLICAVIDEOS_CONFIG explícito em todo comando do engine | prompt |

| 2026-11-15 | Botão próprio Sign in withGoogle tinha a camada oficial ContinuarcomGoogle sobreposta | Clicar no botãoGoogle efetivamente visível; seletor corrigido abriu accountchooser e confirmou sessãoGoogle desconectada | infra |
| 2026-11-18 | QA automático não vê manchete sob o avatar nem clipe do original em outra língua | Antes da fila: olhar quadro 0 e folha a cada 4 s; manchete da capa acima de y=600 no 16:9; clipe com texto vai em quadro livre do avatar e da legenda | prompt |

| 2026-11-20 | Folha final não encontrou último JPEG por diferença entre duração do contêiner e vídeo | Amostrar último quadro com margem de 0,75 s; curto final conferido |

- 24/11/2026 · OpenBot B2: produção V1 falhou sem templates. Gerar `engine/build_scene_templates.py` com a config da peça antes de `produce_blocks.py`; preservar production.json anterior e liberar somente o bloco falho.
| 2026-11-24 | OpenBot C2 parou no v1 por templates/pt/scene-01.html ausente | Gerar build_scene_templates.py com config da peça, preservar production.json falho e liberar só pt-b01 antes de retomar a unidade |

- 24/11/2026 · Previsão x3 do OpenBot C2: calcular posição por grupo efetivo (vertical <=180 s nos horários de imports; horizontal nos de clipes), não pela fila conjunta exibida pela CLI. Conferência corrigiu C2 de 25/11 09h para 24/11 15h, sem alterar a fila.
