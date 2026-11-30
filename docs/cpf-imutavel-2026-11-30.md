# CPF imutável — validação local — 30/11/2026

Implementado em branches locais `codex/cpf-imutavel`, preservando o ajuste anterior de Brasília. Sem merge ou push remoto nesta alteração.

- Backend: `109cd2be38093343d21079c441380b5cd477096e`.
- Frontend: `fe962d55845d9ed334e04c6c544523cc331a388b`.

O CPF é obrigatório no cadastro e, depois de definido, fica visível somente para leitura na edição. O backend rejeita a troca com HTTP409, mesmo quando feita diretamente por ADMIN usando outro CPF válido e livre. A comparação considera a normalização, permitindo manter o próprio CPF com outra máscara. A verificação ocorre antes de alterar qualquer campo ou versão de sessão.

Contas legadas com CPF nulo podem completá-lo uma única vez; depois ficam protegidas. O DTO de edição segue obrigatório e envia o CPF atual. Readonly mantém o valor no formulário e permite copiar, sem a perda de contraste de um campo desabilitado. CPF e telefone únicos, JWT, permissões, isolamento e schema permanecem iguais. Não há migração nem nova API externa.

## Evidências

- Antes da correção, os novos testes de API retornavam200 ao trocar CPF, e o campo na interface permanecia editável.
- Depois:393 testes backend aprovados, zero falhas/erros/ignorados; JaCoCo85/85 atendido.
- Angular:216 testes aprovados e build de produção concluído.
- Playwright:19 cenários aprovados; em1280/390px verifica campo não editável, PUT adulterado409 com mensagem de CPF, GET com CPF preservado e edição normal de telefone.
- Revisão independente somente leitura sem problemas concretos de contrato, segurança ou regressão.
- Build das imagens e smoke Docker isolado aprovados; testes com H2 temporário, sem criar ou modificar usuários reais. Recursos temporários removidos.
- Backup custom PostgreSQL e catálogo validados antes da atualização; imagens anteriores preservadas, sem remoção de volumes ou ensaio de restauração.
- Docker local `gestao-de-acao` atualizado nas revisões acima; frontend HTTP200, APIs protegidas401 sem autenticação, bundles com a regra de somente leitura e labels corretos.
- Dados preservados:5 usuários,26 ações,49 operações e7 corretoras; schema007/008 e unicidades conferidos. Nenhum CPF real foi alterado pela implantação.

## Onde consultar corretoras aceitas

A fonte do critério de intermediário ativo é a [CVM](https://dados.cvm.gov.br/dataset/intermed-cad). A [consulta oficial de corretoras e distribuidoras](https://www.gov.br/cvm/pt-br/assuntos/regulados/consultas-por-participante/corretoras-e-distribuidoras) direciona ao Cadastro Geral. No arquivo cad_intermed.csv, usar SIT=EM FUNCIONAMENTO NORMAL.

Exemplos técnicos conferidos em30/11/2026, sem cadastrar no banco:

| Instituição | CNPJ | CEP consultado |
| --- | --- | --- |
| XP Investimentos | 02.332.886/0001-04 | 22250-911 |
| Genial Investimentos | 27.652.684/0001-62 | 22250-906 |

Ambas constam ativas no arquivo CVM consultado. As chamadas públicas de CNPJ à BrasilAPI e de CEP ao ViaCEP retornaram200, com razão social e endereço completo, respectivamente. Isso não comprova disponibilidade permanente nem ausência de cadastro duplicado no banco. Se já houver cadastro, reutilizá-lo. Não é necessário abrir conta ou contratar serviços financeiros para testar o cadastro do software.

Nenhum valor de ambiente, credencial ou token foi exposto. Evidências detalhadas nos arquivos cpf-imutavel-*.log/json e corretoras-exemplos-verificados-2026-11-30.json do workspace local.
