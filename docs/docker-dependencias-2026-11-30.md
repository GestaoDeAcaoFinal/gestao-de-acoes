# Entrega das dependências compatíveis — 30/11/2026

## Revisões

- Frontend: `cc659871047748d6939bc77ab87becb01335e232`.
- Backend mantido: `f6e151276786a6a81d84db7ce0dfb3585111506f`.
- Projeto Compose: `gestao-de-acao`, com as imagens locais `gestao-acao-front:local` e `gestao-de-acao:local`.

Foi sincronizado somente o lockfile de dependências do frontend, além das referências e desta documentação. Angular Core/compiler-cli permanecem em 20.3.35 e TypeScript em 5.9.3. CLI/build passam de 20.3.42 para 20.3.43, com atualizações transitivas compatíveis. Não houve alteração de fontes, layout, autenticação, contratos, regras de negócio, cadastro de tickers ou backend. A migração Angular 21/22 está fora desta entrega.

## Validação da correção

- Instalação reproduzível `npm ci` e consistência da árvore de dependências aprovadas.
- Auditoria npm local: 34 pacotes afetados (11 altos/23 moderados) → 21 moderados, zero altos/críticos; auditoria omitindo desenvolvimento sem vulnerabilidades conhecidas retornadas.
- 207 testes Angular, build de produção, 18 cenários Playwright e smoke Docker isolado aprovados. O smoke cobre Nginx, JWT, USER/ADMIN, revogação de sessões, telefone único, último administrador e fallback SPA.
- Os testes usaram H2 temporário e provedores simulados; nenhum dado real foi criado/modificado pelos testes e nenhuma consulta aos provedores externos foi enviada.
- Revisão independente do lockfile: sem achados concretos de regressão ou violação do escopo. A suíte completa do backend não foi repetida localmente nesta entrega, pois ele não foi alterado; o CI do conjunto executa sua verificação independentemente.
- SHA256 do lockfile original e consolidado: `7c335991eed57ecf06d9f71f064b977c973ac7409a3ddb75fd1d96ce6b8dc214`.
- CI da branch frontend aprovado antes do merge: [execução 46406922930](https://github.com/GestaoDeAcaoFinal/frontend/actions/runs/46406922930). A publicação de master e main dispara novas execuções independentes no GitHub Actions.

## Docker de uso

Backup custom do PostgreSQL realizado antes da atualização, com catálogo conferido; imagens anteriores preservadas para rollback. Não houve ensaio de restauração. O frontend foi reconstruído com label da revisão exata; a imagem backend permaneceu na mesma revisão. O container frontend foi recriado e o backend existente iniciado no projeto atual, mantendo o PostgreSQL do host e sem remover volumes. Nenhuma imagem foi publicada em registry externo.

Após iniciar, a verificação confirmou frontend HTTP 200, APIs protegidas retornando 401 sem autenticação, bundles atuais, labels corretos e schema com CPF/telefone únicos e migrações 007/008 presentes. As contagens abaixo são iguais às capturadas no backup:

- 5 usuários; 23 ações; 49 operações; 7 corretoras.

Os 21 alertas moderados continuam para a etapa futura de migração. Alertas divergentes do Dependabot não foram encerrados; a contagem de alertas GitHub não usa a mesma unidade da auditoria npm de pacotes. Os avisos anteriores de depreciação Sass/Bootstrap continuam presentes. Esta entrega não representa varredura integral de segurança do backend, do sistema operacional ou das imagens base.
