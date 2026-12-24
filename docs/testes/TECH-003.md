# TECH-003 — Evidências de 24/12/2026
Windows 11, PowerShell 7.7, JDK 27, Maven 3.10.3, Node 24.24.0 e npm 11.21.3.
- CA01 aprovado. Os 23 arquivos Java usam pacotes correspondentes aos diretórios. Nenhuma pasta in ou out em src. Preservado o espaço local na assinatura da porta de entrada.
- CA02 aprovado. A primeira compilação de testes falhou por método indisponível no ArchUnit 1.5.1. Após usar haveNameMatching, passaram 6 testes de arquitetura, 4 de serviço, 1 de mapper e 1 HTTP.
- CA03 aprovado. Seis testes Angular passaram. scripts/local.ps1 -SemBuild -Porta 8081 iniciou PID 39508. scripts/smoke.ps1 -BaseUrl http://127.0.0.1:8081 -MensagemEsperada 'Olá, jovem!' confirmou saúde, ID 1, legado, HTML e JS. Título conferido no navegador integrado. Sem ERROR ou Caused by nos logs de .cache/local/8081/20261224-121118-890-29644.
- CA04 build aprovado com scripts/build.ps1 -Offline e verificação dos recursos integrados. node --test scripts/testes/novo.test.mjs registrou 8 aprovações e 1 cenário ignorado por restrição de junção física. Sem build separado do derivado.

## Reteste de 24/12/2026 · 0.4.0 · QA independente

- CA03 · A revisão encontrou “ErroResponse interno.” no HTTP 500. Após a correção, SaudacaoHttpTest conferiu status 500 e mensagem “Erro interno.” em GET /api/saudacao/3 com repositório simulado. O Maven offline clean verify passou. Os relatórios em projeto-base-service/target/0.4.0/surefire-reports confirmam 12 testes aprovados, sem falhas, erros ou omissões.
- CA03 · O esbuild foi bloqueado com spawn EPERM antes da execução dos testes Angular. Sem nova compilação Angular, smoke ou validação visual. O Orquestrador confirmou por SHA-256 que HTML, JS e CSS locais coincidiam com os recursos dos JARs anterior e reconstruído.
- CA04 · O Orquestrador repetiu node --test scripts/testes/novo.test.mjs. Nove aprovações, incluindo a recusa da junção física, sem omissões. Sem build separado do derivado. SHA-256 conferido do JAR integrado 0.4.0 reconstruído com os recursos Angular existentes: 5AE23885C4C704132E369894859EBFF8FC33B4DE86BFB5796CD70BF3912CA1D6.
