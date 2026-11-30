# Ajuste local de fuso e orientação de corretoras — 30/11/2026

Estado: implementado e aplicado ao Docker local, em branches `codex/fuso-brasilia`. Sem merge, push ou novo CI remoto nesta alteração.

- Backend: `61f7655e0afd4560fe80a86cf5aa50d3a396140f`.
- Frontend: `20dd2c9c33e1356c784f1ee63f98d4755487e564`.

As cinco gerações de datas de negócio usam explicitamente `America/Sao_Paulo`; o container backend também define TZ. JWT, caches, limites e contratos da API foram preservados. O frontend usa a mesma regra para exibição e filtros: strings sem offset representam Brasília; instantes com offset são convertidos para UTC−3; datas sem horário mantêm o dia. O rodapé informa o fuso.

Registros antigos não foram deslocados automaticamente: os timestamps sem offset não permitem determinar se sua origem foi UTC no Docker ou horário local no IntelliJ. O ajuste garante o fuso explícito em novos registros/atualizações; uma eventual correção histórica exige identificação da origem dos dados.

O formulário de corretoras agora orienta usar o CNPJ da instituição intermediária ativa na CVM, e não o da empresa da ação. As regras do backend não foram relaxadas. Consulte [requisitos e diagnóstico](../backend/docs/horarios-e-corretoras.md).

## Validação executada

- Regressões antes da correção: cinco falhas de serviço sob JVM UTC e um E2E mostrando dia/horário incorretos em navegador UTC.
- Backend `clean verify`:389 testes aprovados, zero falhas/erros/ignorados; limites JaCoCo85/85 atendidos.
- Angular:214 testes aprovados e build de produção concluído.
- Playwright:19 cenários aprovados, incluindo formato legado sem offset, instante UTC, mudança de dia e filtros em navegador UTC.
- Revisão independente dos diffs sem problemas bloqueadores. O contrato atual só retorna LocalDateTime sem offset; uma futura API mista exige revisar também a ordenação de recentes na home, que ainda usa new Date.
- Smoke das imagens aprovado com Nginx, JWT, perfis, revogação, telefone único, último ADMIN e SPA. Banco H2, provedores simulados, containers/redes temporários removidos.
- Imagens Docker de uso reconstruídas com labels das revisões acima; containers existentes recriados sem remoção de volumes. Backup custom PostgreSQL e catálogo validados antes da atualização; não houve ensaio de restauração.
- Depois da atualização:frontend HTTP200 e APIs protegidas401 sem autenticação; schema e revisões conferidos; contagens5 usuários,26 ações,49 operações e7 corretoras preservadas.
- Comando date no backend confirmou `-03 -0300` (antes era UTC+0000).

As consultas de diagnóstico aos provedores públicos foram somente leitura e estão descritas na documentação de requisitos. Nenhuma corretora, usuário ou operação real foi criada pelos testes. Nenhum valor de ambiente, credencial ou token foi exposto.
