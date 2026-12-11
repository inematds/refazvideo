# Handoff — lote Claude Duet (11/12/2026, checkpoint 3)

Pedido verbatim em `longrun/2026-12-11-claude-duet-lote/goal.md`. Base `~/projetos/output/explica-tDE2FVehUw4/`.

## Feito
- Curso https://inematds.github.io/claude-duet-v73/ e kit https://inematds.github.io/claude-duet-kit/guia/ (PT/EN/ES) pelo Codex inematds. Revisor R1 reprovou 6 (login seguro × assumir controle; PT nas versões EN/ES) → Codex corrigiu → revisor R2 aprovou 8 (registrado no revisor-nota).
- Telegram INEMA.CCODE: https://t.me/c/3012468959/7702 (MENU msg 7718, VIP 306 msg 35652).
- Portal: curso id 399 + updatesData; kit em communityProjects + projectUpdatesData; enrichment; pushes portal f51b573, inemabuscas ac100df, inemapro 27067a6.
- Vídeos: fase 1 das 5 peças feita; fase 2 no continua, fila "duet" (msgs v3 3177, 3178, 3180, 3181, 3182).

## Em andamento
- Codex R2 (unidade `codex-duet-r2`, brief `BRIEF-CODEX-CORRECAO-R2.md`, resultado `CORRECAO-R2.resultado.md`): pequenos ajustes do revisor R2.

## Falta
1. Depois do R2: backlink (atualiza-portal passo 4b) no `index.html` do curso: ficha `https://www.inema.club/cursos/399-<slugify(title)>/`.
2. `translated-courses.ts` do portal: linhas EN e ES do curso (id 399) e do kit (10000+).
3. Embed dos vídeos no guia/portal quando saírem da fila (bilhete separado, refazvideo 1.11.4).

## Não fazer
- Não mexer no repo do curso/kit enquanto `codex-duet-r2` estiver ativo. — chave: `codex-duet-r2`
- Não citar o autor da referência nem "4 C's".
- Não mexer em ~/projetos/oswork.
- Não usar ~/.codex (conta errada); só ~/.codex-2.

## Perguntas-teste
1. Qual o id do curso no portal? — chave: `399`
2. Link do tópico no Telegram? — chave: `7702`
3. Nota do revisor R2? — chave: `8`
4. Qual unidade systemd faz o ajuste final? — chave: `codex-duet-r2`
5. CODEX_HOME da conta inematds? — chave: `.codex-2`


<!-- handoff-estado:inicio -->
## Estado gravado pelo script (não editar)

Gravado por handoff-grava.py no momento do handoff. `--conferir` compara com o projeto agora.

- commit: 2ba74a51fa57f757a7b31041236f270b34fbd078 · branch: main
- arquivos sujos fora de handoffs/: 29
- `FALHAS.md` · sha256:cc54a9ea3cb5 · sujo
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
- `longrun/2026-12-11-claude-duet-lote/canal.md` · sha256:2859afc0381b · sujo
- `longrun/2026-12-11-claude-duet-lote/decisions.md` · sha256:4071837ba10a · sujo
- `longrun/2026-12-11-claude-duet-lote/failures.md` · sha256:6f4344f3d04e · sujo
- `longrun/2026-12-11-claude-duet-lote/goal.md` · sha256:0c6e3377227e · sujo
- `longrun/2026-12-11-claude-duet-lote/plan.md` · sha256:85efe2edce28 · sujo
- `longrun/2026-12-11-claude-duet-lote/progress.md` · sha256:6f7e774304e1 · sujo
- `longrun/2026-12-11-claude-duet-lote/state.md` · sha256:76ce8c847ff6 · sujo
<!-- handoff-estado:fim -->
