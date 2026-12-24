# TECH-001 — Evidências de 21/12/2026
Windows 11, PowerShell 7.7.0, JDK 27.0.1.1, Maven 3.10.3, Spring Boot 4.2.0, ArchUnit 1.5.1 (test), Node 24.24.0, npm 11.21.3, Angular 22.3.4, CLI 22.3.2, TypeScript 6.0.3, Vitest 4.1.12. Seleção de usuário pelos scripts. O PATH herdado é divergente. Aviso npm de configuração http-proxy não interrompeu o build.

| CA | Procedimento | Observado |
|---|---|---|
| 01 | Conferir instruções, recuperação e referências | Pai e oito perfis, 14 modelos. Links Markdown locais verificados. |
| 02 | Comparar HU-001, review e relatórios anteriores | Registros retrospectivos distinguem teste da confirmação humana de 0.1.0. |
| 03 | Maven clean verify, Java 27 | Surefire 3.6.1: seis testes ArchUnit, dois do caso de uso e um HTTP, todos passaram. A regra negativa detectou a dependência simulada. Relatórios regeneráveis em backend/target/0.3.0/surefire-reports. |
| 04 | node --test scripts/testes/novo.test.mjs | Node reportou 8 aprovações (incluindo o teste agrupador), zero falhas e uma verificação pulada. Junção física proibida pelo Windows. Metadados simulados de link foram recusados. A suíte gerou e removeu a cópia temporária isolada, preservou a origem e recusou sobrescrita, nome java.* e segredo simulado. Não compilou o derivado. |
| 05 | ./scripts/diagnostico.ps1 -SemInstalar -Porta 8080 e ./scripts/build.ps1 -Offline | Compilação Angular e Maven aprovada, versão unificada e recursos conferidos no JAR. Três cenários Vitest aprovados: carregamento e sucesso, 503 seguido de recuperação, evento de timeout. |
| 06 | ./scripts/local.ps1 -SemBuild -Porta 8080, ./scripts/smoke.ps1 -BaseUrl http://127.0.0.1:8080 e navegador | Java PID 34544 no momento do teste. Actuator UP, contrato JSON, HTML e JS confirmados. Navegador exibiu título “Olá, mundo!” no DOM, 672 × 88 em viewport 1280 × 720. Console sem erros observados. Sem captura de imagem por timeout. Falha e recuperação simuladas no teste Angular, sem simulação no navegador. |

Registro local da sessão em .cache/local/8080/20261221-231443-736-3960/instancia.json, logs sem ocorrências de ERROR ou Exception na conferência. O estado de execução pode expirar. O teste não representa homologação humana, auditoria de segurança completa ou disponibilidade permanente.
