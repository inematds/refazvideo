# Handoff — 2026-12-16 — refazvideo cão robô com jato (lives6), fase 1

## Projeto e escopo
~/projetos/refazvideo. Pedido do Nei (bot v3, job #213989): "refazvideo https://www.facebook.com/share/r/1FWRZViXkh/ lives6". Trabalho em ~/projetos/output/explica-1954169425937203. Antes, no job #213988, houve só resposta no chat sobre a página "Ideas de negocio" (nada alterado).

## Objetivo atual
Short 9:16 publicado no lives6, enviado ao v3 e virando projeto (AGENTS.md 1.12.4). Critério: CONTINUAR.resultado "FEITO".

## Estado aceito
- [confirmed] fatos, chamada e roteiro prontos — evidência: teste: checar_chamada.py → chamada ok; critico_chamada.py → nota 8 (antes do ajuste "Você imaginava")
- [confirmed] avatar enviado ao estúdio HeyGen, id 4f186e0143d948a2b06d59f3f4606c25 — evidência: arquivo: ~/projetos/output/explica-1954169425937203/envio.log
- [confirmed] capa Codex conferida e clipes reais (Onyx e The Robot Report) cortados — evidência: media/
- [confirmed] vigia continua registrado como cao-jato (msg 4321), travado por FASE1_OK — evidência: teste: bash confere.sh → esperando avatar

## Proposto / tentado, não confirmado
- [?] render do avatar no HeyGen: envio.log terminou com submit=false e URL de upsell; conferir se não ficou em Draft
- [unverified] clipes atuais têm 56–59% de área borrada (letterbox): precisam ser recortados

## Decisões
- Não usar imagens do reel de origem (marca d'água do autor DetailFuse) nem apagar a marca; visual = vídeo dos fabricantes + ilustração.
- Fala não diz "novo": a cauda NAUT é de 2022.

## Não fazer (restrições e travas)
- Avatar só pelo estúdio HeyGen, nunca API nem troca de plano — fonte: CLAUDE.md global
- Nenhuma API de modelo — fonte: CLAUDE.md global
- Sem crédito ao reel de origem — fonte: AGENTS.md
- Não citar a arma/equipamento nas costas do robô; fatos só de fatos.md — fonte: fatos.md
- Não mexer no salao-vivo (#213468) — fonte: pedido do Nei
- Nunca excluir no Telegram; não mexer no Vercel — fonte: CONTINUAR.md

## Arquivos alterados
- Fora do projeto: ~/projetos/output/explica-1954169425937203/ (fatos.md, pedido.json, chamada.json, roteiro/pt.json, media/, clips/, confere.sh, CONTINUAR.md, v1/APROVADO_HEYGEN)
- Fora do projeto: ~/projetos/explicavideos/examples/cao-jato.json e cao-jato-v2.json

## Memória e regras duráveis tocadas
- nenhuma

## Verificação
- Rodado: explica.py prepare → 1 bloco, 3 cenas, 574 chars
- Não rodado: render v1/v2, QA, revisor — dependem do avatar e dos clipes recortados

## Estado em execução
- Processos: unidade systemd --user baixa-cao-jato (baixa o avatar; parar com systemctl --user stop baixa-cao-jato); timer continua.timer
- Servidores: nenhum
- Worktrees: nenhum

## Perguntas abertas e adiados
- Adiado: catálogo de mecanismos no ideia-compartilhavel (job #213988) — espera o Nei

## Pela metade
- Recorte dos clipes — parou em: frames conferidos da Onyx e do braço — falta: recortar em 9:16 sem borrão (8 a 10 trechos curtos; braço 0 a 11 s ainda não usado; logo do canto inteiro ou fora), 1 ou 2 ilustrações Codex para a cena 2, material.md, ajustar CONTINUAR (tela "MAIS DE 5 KM/H"; projeto.sh destacado sem travar o resultado), checar HeyGen, criar FASE1_OK

## Próxima ação exata
Recortar os clipes, atualizar media/material.json e CONTINUAR.md e criar ~/projetos/output/explica-1954169425937203/FASE1_OK para soltar o vigia. Já coberto pelo pedido do Nei.

## Mapa de retomada
- ~/projetos/output/explica-1954169425937203/CONTINUAR.md — o que falta
- ~/projetos/output/explica-1954169425937203/fatos.md — travas de conteúdo
- AGENTS.md — método

## Perguntas-teste
1. Qual é a tarefa atual e o critério de pronto? → Short lives6 do cão robô com jato — fonte: só nesta conversa — chave: `lives6`
2. Qual foi a última decisão e por quê? → não usar imagens do reel por causa da marca d'água — fonte: só nesta conversa — chave: `marca`
3. O que não pode mudar? → avatar só pelo estúdio — fonte: AGENTS.md — chave: `estúdio`
4. O que está pela metade? → recorte dos clipes — fonte: só nesta conversa — chave: `clipes`
5. Qual é a próxima ação e precisa de aprovação? → recortar e criar FASE1_OK, sem aprovação nova — fonte: só nesta conversa — chave: `FASE1_OK`

## Checagem de compartilhamento
- Sem segredos, tokens, cookies, dados pessoais ou endpoints privados: sim


<!-- handoff-estado:inicio -->
## Estado gravado pelo script (não editar)

Gravado por handoff-grava.py no momento do handoff. `--conferir` compara com o projeto agora.

- commit: 94a6657d1a35d38a06422a2a132eb7dd9d54ddac · branch: main
- arquivos sujos fora de handoffs/: 37
- `FALHAS.md` · sha256:cc54a9ea3cb5 · sujo
- `LICOES.md` · sha256:b348732677f3 · sujo
- `longrun/2026-10-10-rea-ghidra/canal.md` · sha256:a8767d94d105 · sujo
- `longrun/2026-10-10-rea-ghidra/decisions.md` · sha256:4071837ba10a · sujo
- `longrun/2026-10-10-rea-ghidra/failures.md` · sha256:6f4344f3d04e · sujo
- `longrun/2026-10-10-rea-ghidra/goal.md` · sha256:0f46c0261d5b · sujo
- `longrun/2026-10-10-rea-ghidra/plan.md` · sha256:85efe2edce28 · sujo
- `longrun/2026-10-10-rea-ghidra/progress.md` · sha256:3f5e43f2002c · sujo
- `longrun/2026-10-10-rea-ghidra/state.md` · sha256:6f26f7a699bd · sujo
- `longrun/2026-10-12-rea-tecnico-consolidado/canal.md` · sha256:4398fd483f3c · sujo
- `longrun/2026-10-12-rea-tecnico-consolidado/decisions.md` · sha256:4071837ba10a · sujo
- `longrun/2026-10-12-rea-tecnico-consolidado/failures.md` · sha256:6f4344f3d04e · sujo
- `longrun/2026-10-12-rea-tecnico-consolidado/goal.md` · sha256:ce88713ff3f9 · sujo
- `longrun/2026-10-12-rea-tecnico-consolidado/plan.md` · sha256:85efe2edce28 · sujo
- `longrun/2026-10-12-rea-tecnico-consolidado/progress.md` · sha256:6f7e774304e1 · sujo
- `longrun/2026-10-12-rea-tecnico-consolidado/state.md` · sha256:b0597fa21948 · sujo
- `longrun/2026-11-28-qa-apelo-5-correcoes/canal.md` · sha256:998ad744e713 · sujo
- `longrun/2026-11-28-qa-apelo-5-correcoes/decisions.md` · sha256:4071837ba10a · sujo
- `longrun/2026-11-28-qa-apelo-5-correcoes/failures.md` · sha256:6f4344f3d04e · sujo
- `longrun/2026-11-28-qa-apelo-5-correcoes/goal.md` · sha256:320d61b23fe6 · sujo
- `longrun/2026-11-28-qa-apelo-5-correcoes/plan.md` · sha256:85efe2edce28 · sujo
- `longrun/2026-11-28-qa-apelo-5-correcoes/progress.md` · sha256:adba97346d2a · sujo
- `longrun/2026-11-28-qa-apelo-5-correcoes/state.md` · sha256:76ce8c847ff6 · sujo
- `longrun/2026-12-11-claude-duet-lote/canal.md` · sha256:bc252555722f · sujo
- `longrun/2026-12-11-claude-duet-lote/decisions.md` · sha256:4071837ba10a · sujo
- `longrun/2026-12-11-claude-duet-lote/failures.md` · sha256:6f4344f3d04e · sujo
- `longrun/2026-12-11-claude-duet-lote/goal.md` · sha256:0c6e3377227e · sujo
- `longrun/2026-12-11-claude-duet-lote/plan.md` · sha256:85efe2edce28 · sujo
- `longrun/2026-12-11-claude-duet-lote/progress.md` · sha256:6f7e774304e1 · sujo
- `longrun/2026-12-11-claude-duet-lote/state.md` · sha256:76ce8c847ff6 · sujo
- `longrun/2026-12-16-claude-voz-lote/canal.md` · sha256:c95b32142ab7 · sujo
- `longrun/2026-12-16-claude-voz-lote/decisions.md` · sha256:4071837ba10a · sujo
- `longrun/2026-12-16-claude-voz-lote/failures.md` · sha256:6f4344f3d04e · sujo
- `longrun/2026-12-16-claude-voz-lote/goal.md` · sha256:26d680095072 · sujo
- `longrun/2026-12-16-claude-voz-lote/plan.md` · sha256:85efe2edce28 · sujo
- `longrun/2026-12-16-claude-voz-lote/progress.md` · sha256:6f7e774304e1 · sujo
- `longrun/2026-12-16-claude-voz-lote/state.md` · sha256:8e48d29d48ee · sujo
<!-- handoff-estado:fim -->
