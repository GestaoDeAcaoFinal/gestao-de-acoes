# GestaoAcaoFront

## Executar o Gestão de Ações localmente

Contratos e permissões atuais: [referência da API](docs/contratos-atuais.md).

Automação de testes, validação Docker e ordem de publicação: [entrega e CI](docs/entrega-ci.md).

Interface aprovada, estilos compartilhados, responsividade e confirmação de operações: [Portfolio Studio](docs/redesign-portfolio-studio.md).

Requisitos: Node.js `^20.19.0`, `^22.12.0` ou `>=24.0.0`, dependências do
`package-lock.json`, Java 17, Maven e PostgreSQL local.
Configure o `.env` do backend a partir do exemplo do próprio backend, sem versionar credenciais.

Frontend atualizado para Angular 20.3.35, CLI 20.3.42 e TypeScript 5.9.3.
Use `npm.cmd ci` após atualizar o checkout para instalar as versões registradas no lockfile.

No diretório `GestaoDeAcao`, abra um terminal PowerShell e execute:

```powershell
$env:SPRING_APPLICATION_JSON='{"server.address":"127.0.0.1"}'
mvn spring-boot:run "-Dspring-boot.run.profiles=dev"
```

O perfil `dev` deve ser selecionado explicitamente: a chave `SPRING_PROFILES_ACTIVE`
em um `.env` importado como arquivo de propriedades não equivale a uma variável de ambiente.
O comando acima usa o PostgreSQL configurado em `DB_URL` e inicia o backend em `127.0.0.1:8080`.
Configure `BRAPI_TOKEN` no ambiente local ou use a configuração de execução existente no IntelliJ.
Um terminal separado não herda as variáveis dessa configuração da IDE. Não sobrescreva
`integracoes.brapi.token` com valor vazio no JSON. Nunca coloque esse token no Angular.

Em outro terminal, dentro de `gestao-acao-front`:

```powershell
npm.cmd ci
npm.cmd start -- --host 127.0.0.1 --port 4200
```

Abra `http://127.0.0.1:4200/`. Entre com uma conta cadastrada no backend.
O inicializador de desenvolvimento cria o administrador configurado somente se ele ainda não existe;
alterar a senha no `.env` não altera automaticamente um usuário já cadastrado.

### Permissões e sessão

- ADMIN: consultas, operações, cadastro de ações/corretoras, cotações e administração de usuários.

O cadastro administrativo exige username, CPF válido e único, telefone brasileiro com DDD e senha inicial. A edição exige completar CPF e telefone das contas antigas; o login dessas contas continua funcionando com username e senha. O formulário aceita CPF com ou sem máscara e telefone fixo/celular com DDD, normalizando ambos antes do envio. A senha continua no fluxo separado de troca durante a edição. Essa funcionalidade exige o backend com a migração Liquibase `007-cpf-telefone-usuario.xml`; não utiliza API externa nem confirmação por SMS.

A atualização geral de cotações usa uma fila sequencial por provedor, com processamento brasileiro e internacional independente. A espera por orçamento local é informada pelo backend como HTTP503 `AGUARDANDO_COTA`, com prazo validado pelo cliente e até duas novas tentativas canceláveis. Falhas externas não são repetidas automaticamente e erros401/403 interrompem o lote. Catálogos acima da cota disponível ainda podem aguardar a próxima janela; não houve aumento do plano nem alteração do cadastro de tickers. A validação atual inclui 207 testes Angular, 18 cenários Playwright em Chrome e build de produção, com teste de regressão para impedir que o foco automático desvie o preenchimento de outro campo.

Validação inicial do cadastro em25/11/2026: 193 testes Angular, build de produção e17 testes Playwright em Chrome aprovados. O cadastro foi exercitado em1280px e390px com backendH2 isolado, incluindo CPF inválido, persistência, edição e duplicidade; as capturas foram inspecionadas. As fixtures do smokeDocker foram atualizadas, mas esse smoke não foi executado nesta etapa. O build ainda apresenta avisos de depreciação Sass/Bootstrap.
- USER: consultas, carteira e compra/venda.
- O JWT fica no `sessionStorage` da aba. Logout e expiração limpam a sessão.
- `401` em recurso protegido encaminha ao login; `403` mantém a sessão e apresenta o erro de permissão.
- O backend valida assinatura e permissões. A leitura dos claims pelo Angular serve à navegação e à interface.
- O backend usa uma versão de sessão no JWT. Alterar senha, username, papel ou status invalida
  os tokens anteriores na próxima requisição. Reativar a conta não revalida esses tokens.
- Tokens anteriores à migração `006-versao-sessao` exigem novo login. Não há refresh token automático.

### Verificação

```powershell
npm.cmd test -- --watch=false --browsers=ChromeHeadless --progress=false
npm.cmd run build
```

O build inicial está abaixo do orçamento de aviso de 500 kB. Podem aparecer avisos de
depreciação Sass do Bootstrap 5.3; confira o código de saída. Além dos testes unitários,
há uma suíte E2E com navegador e backend reais, descrita em [Validação E2E](docs/validacao-e2e.md).

As páginas são carregadas sob demanda em `app.routes.ts`. Os estilos globais do Bootstrap
usam imports selecionados em `src/bootstrap.scss`, tanto no build quanto nos testes.
Ao adicionar um componente Bootstrap, inclua seu partial nesse arquivo e verifique os estilos.
Não importe também `bootstrap.min.css`, pois isso duplicaria os estilos e aumentaria o bundle.

### Endereços da API

Em desenvolvimento, `environment.ts` aponta para `http://localhost:8080`.
Em produção, `environment.production.ts` usa `/api` e `nginx.conf` remove esse prefixo no proxy.
As rotas financeiras chegam ao backend sem prefixo (`/acoes`, `/corretoras`, `/operacoes`), enquanto
login e usuários usam `/api/auth/login` e `/api/usuarios` no backend. Por isso, o login público no
proxy atual usa `/api/api/auth/login`. Não remova o segundo prefixo sem ajustar o backend/proxy em conjunto.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.26.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

O backend também rejeita telefone já cadastrado em outra conta (HTTP 409), inclusive na edição; a interface preserva o formulário e apresenta a mensagem retornada. Os testes E2E cobrem o conflito de CPF e telefone em desktop e mobile e a manutenção do próprio número.

Os horários exibidos e os filtros de histórico seguem Brasília (UTC−3): datas sem offset da API representam Brasília; instantes com offset são convertidos. O formulário de corretoras orienta informar o CNPJ do intermediário ativo na CVM, e não da empresa emissora da ação.

O CPF já definido fica somente para leitura na edição. O backend também bloqueia a troca; contas antigas sem CPF podem completá-lo uma única vez.

## Testes com relatório de cobertura

Na pasta do frontend (`gestao-acao-front` no checkout individual ou `frontend` no conjunto), com as dependências instaladas por `npm.cmd ci` e Chrome disponível:

```powershell
npm.cmd run test:coverage
Start-Process .\coverage\gestao-acao-front\index.html
```

O comando executa uma única rodada dos testes Jasmine no Chrome Headless pelo Karma, mostra o total de testes e o resumo de cobertura no terminal e gera o relatório HTML. Não utiliza o backend nem altera seu banco. Se houver teste com falha, o processo termina com código diferente de zero.

Os parâmetros `--pool=threads`, `--maxWorkers` e `--testTimeout` de exemplos Vitest não são opções do nosso executor Karma e não devem ser acrescentados. Não é necessário migrar o executor para obter cobertura.

O relatório separa statements (instruções), branches (ramificações), functions e lines. A exigência 85/85 configurada no JaCoCo é do backend; este comando não cria nem afirma um limite equivalente no frontend. Os relatórios gerados em `coverage/` são locais e não devem ser versionados.
