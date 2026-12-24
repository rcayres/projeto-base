# projeto-base

## Windows por duplo clique

Com o PostgreSQL iniciado, abra **Executar-Projeto.bat** na raiz. Pressione **2** para usar o JAR atual ou **1** para testar, recompilar e executar após mudanças. Digite a senha do PostgreSQL quando solicitada. O navegador abre após a validação da API e dos arquivos Angular em http://127.0.0.1:8080/ por padrão. Mantenha a janela aberta. Para encerrar, use Ctrl+C e confira a liberação da porta.

Use **3** para testar e compilar, **4** para diagnosticar o ambiente, **5** para testar a instância na porta configurada e **0** para sair. As opções 1, 3 e 4 exigem PowerShell 7 no PATH e dependências npm já instaladas. Maven pode consultar o repositório de dependências. As opções 2 e 5 também aceitam Windows PowerShell 5.1. O atalho Iniciar-Projeto.cmd equivale à opção 2 e aceita uma porta alternativa.

Os atalhos usam RemoteSigned somente no processo iniciado. Políticas corporativas prevalecem. Se o navegador não abrir, consulte a URL exibida no terminal.

## Execução manual
Módulos `projeto-base-service` e `projeto-base-frontend`. Versão 0.4.0. Confira o [PostgreSQL](docs/tecnica/banco-dados.md) previamente. A aplicação requer tabela e dados existentes. O inicializador local solicita a senha se DB_PASSWORD não estiver definida. Evite exportar credenciais para terminais de desenvolvimento do frontend.
Para compilar, testar e servir o pacote no Windows, execute `./scripts/local.ps1` no PowerShell 7 na raiz. Aguarde a URL após o teste de saúde. Use Ctrl+C para encerrar ou escolha outra porta com `-Porta 8081`. A primeira execução requer npm e Maven Central. O build prioriza os diretórios de ferramentas cadastrados pelo usuário e guarda o cache Maven em `.cache/maven`.
Para criar outro produto, use o gerador conforme [guia de geração](docs/tecnica/geracao.md). Faça a simulação antes de gravar. Não copie a raiz manualmente. Para retomar atividades leia [governança](AGENTS.md), [estado](PROJECT_STATUS.md) e [contexto](docs/overview/projeto.md).

## Execução rápida no Windows
No PowerShell 7 na raiz, rode `./scripts/diagnostico.ps1 -Porta 8080`. Se houver JAR da versão atual, use `.\Iniciar-Projeto.cmd` ou `./scripts/local.ps1 -SemBuild -Porta 8081`. O atalho também aceita a porta como argumento. Aguarde o teste de saúde e confirme a tela no navegador. Consulte [operação](docs/tecnica/operacao.md) para pré-requisitos, diagnóstico e reversão.

O build padrão reinstala as dependências travadas com npm ci. Para reutilizar as dependências existentes, use `./scripts/build.ps1 -SemInstalar`. Com o cache Maven completo use `./scripts/build.ps1 -Offline`. Confira a seleção do [ambiente](docs/tecnica/ambiente.md) antes de comandos manuais.
Para desenvolvimento, abra dois terminais na raiz. No primeiro execute:
```powershell
Set-Location projeto-base-service
# Terminal exclusivo do serviço, com DB_PASSWORD injetada externamente
mvn.cmd spring-boot:run "-Dspring-boot.run.profiles=local" "-Dspring-boot.run.arguments=--server.address=127.0.0.1 --server.port=8080"
```
No segundo execute:
```powershell
Set-Location projeto-base-frontend
npm.cmd ci
npm.cmd start
```
Acesse http://localhost:4200. Para gerar o JAR, execute ./scripts/build.ps1 na raiz. Consulte docs/tecnica/operacao.md para testes, implantação e reversão.
