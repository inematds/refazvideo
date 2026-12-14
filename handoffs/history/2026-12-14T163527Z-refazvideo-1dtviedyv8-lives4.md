# Handoff — 2026-12-14 — refazvideo de um reel do Facebook para o lives4 (job #207176)

## Projeto e escopo
~/projetos/refazvideo. Pedido via Telegram (openpcbot v3): `refazvideo https://www.facebook.com/share/v/1DTViEDyv8/ lives4`. É pedido à parte dos promocionais da imersão, apesar de vir rotulado como complemento do #207082.

## Objetivo atual
Vídeo novo em PT a partir da referência, com avatar do Nei (estúdio HeyGen), publicado no lives4 pelo playbook AGENTS.md.

## Estado aceito
- [confirmed] Nada produzido nem publicado ainda para este link — evidência: arquivo: AGENTS.md lido; nenhuma pasta explica-*1DTViEDyv8* em ~/projetos/output

## Proposto / tentado, não confirmado
- nenhum

## Decisões
- Trabalho longo (avatar, render) passa para o vigia continua com CONTINUAR.md — o job anterior #207082 morreu no timeout de 10800s.

## Não fazer (restrições e travas)
- HeyGen só pelo estúdio, nunca API; gravar v1/APROVADO_HEYGEN — fonte: AGENTS.md e ~/.claude/CLAUDE.md
- Sem crédito da fonte e sem rosto do apresentador original — fonte: AGENTS.md
- Nada de API sem autorização explícita — fonte: ~/.claude/CLAUDE.md
- Publicar no lives4, não no canal padrão — fonte: dito pelo usuário em 14/12, só nesta conversa

## Arquivos alterados
- nenhum (FALHAS.md, LICOES.md e longrun/ já estavam sujos antes; não são desta sessão)
- Fora do projeto: nenhum

## Memória e regras duráveis tocadas
- nenhuma

## Verificação
- Rodado: consulta somente leitura da fila do openpcbot → #207313 (pergunta de situação) na fila
- Não rodado: download e transcrição da referência — ainda não começou

## Estado em execução
- Processos em segundo plano: nenhum
- Servidores / portas: nenhum
- Worktrees / branches abertos: nenhum

## Perguntas abertas e adiados
- Aberta (outro assunto, #207082, dois vídeos promocionais da imersão): chegaram 3 vídeos e 1 foto em ~/projetos/openpcbotv3/store/anexos/2026-12-14/; 6 arquivos acima de 20 MB não baixaram (129,5 / 60,5 / 39,7 / 35,3 / 25,5 / 23,6 MB). O Nei precisa escolher: Telethon, link, ou fazer só com o que chegou.
- Adiado: promocionais — esperam essa resposta.

## Pela metade
- refazvideo 1DTViEDyv8 — parou em: playbook lido — falta: tudo da fase 1 em diante

## Próxima ação exata
Baixar e transcrever a referência com inemavox (passo 1 do AGENTS.md), em ~/projetos/output/explica-<id>/.

## Mapa de retomada
- `AGENTS.md` — playbook
- `LICOES.md` — armadilhas
- `modelos/pedido.md` — modelo do PEDIDO.md

## Perguntas-teste
1. Qual é a tarefa atual e o critério de pronto? → refazer o reel e publicar no lives4 — fonte: só nesta conversa — chave: `lives4`
2. Qual foi a última decisão e por quê? → usar o vigia continua por causa do timeout — fonte: só nesta conversa — chave: `continua`
3. O que não pode mudar? → HeyGen só pelo estúdio — fonte: AGENTS.md — chave: `estúdio`
4. O que está pela metade? → fase 1 não começou — fonte: só nesta conversa — chave: `1DTViEDyv8`
5. Qual é a próxima ação e precisa de aprovação? → baixar e transcrever; não precisa — fonte: AGENTS.md — chave: `transcrever`

## Checagem de compartilhamento
- Sem segredos, tokens, cookies, dados pessoais ou endpoints privados: sim


<!-- handoff-estado:inicio -->
## Estado gravado pelo script (não editar)

Gravado por handoff-grava.py no momento do handoff. `--conferir` compara com o projeto agora.

- commit: 5a680f30f7edbf757b63ac6850c3948ebca50d1a · branch: main
- arquivos sujos fora de handoffs/: 30
- `FALHAS.md` · sha256:cc54a9ea3cb5 · sujo
- `LICOES.md` · sha256:b671a2b7899f · sujo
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
- `AGENTS.md` · sha256:c34df93d4077 · citado
- `modelos/pedido.md` · sha256:e6f849538aaf · citado
<!-- handoff-estado:fim -->
