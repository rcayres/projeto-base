# TECH-002 — Validação parcial de 23/12/2026
Windows, Java 27.0.1.1, Maven 3.10.3, Node 24.24.0, npm 11.21.3. Executado scripts/build.ps1 -SemInstalar e node --test scripts/testes/novo.test.mjs.
| Critério | Resultado | Evidência |
|---|---|---|
| CA01 | Parcial | POM, Angular, scripts e JAR em 0.4.0 com módulos renomeados. A pasta externa permanece _Projeto Base. |
| CA02 e CA03 | Aprovado com repositório de teste | 12 testes Java, zero falhas. Quatro do serviço, um de mapeamento, seis de arquitetura e um HTTP com servidor real e repositório substituto. Ver projeto-base-service/target/0.4.0/surefire-reports. Os cenários HTTP cobrem 200, 400, 404, 500 e 503, ID de correlação e endpoint legado. |
| CA04 | Aprovado com HTTP simulado | Seis testes Angular em dois arquivos abrangem serviço e componente. |
| CA05 | Parcial | Build integrado aprovado. Node reportou 8 aprovações, 0 falhas e 1 cenário pulado por bloqueio de junção física. |
| Conexão JDBC e chave primária | Aprovado | localhost:5432, db_rcayres, schema projeto_base, tb_saudacao com PRIMARY KEY (id). |
| Consulta do ID 1 | Aprovado | Inicialmente vazia, a tabela recebeu o registro do usuário. SELECT por chave retornou “Olá, jovem!” em transação somente leitura com rollback. |
| API real, smoke e Angular | Aprovado | PID 23272 em http://127.0.0.1:8080/ com saúde UP, /api/saudacao/1 igual ao SQL, /api/saudacao equivalente, HTML e JS disponíveis. Título de nível 1 confirmado na árvore de acessibilidade do navegador. |

Histórico de 23/12/2026 — Na primeira inspeção, db_rcayres estava ausente. Após ajuste pelo usuário, a nova consulta JDBC em transação somente leitura confirmou o destino acima. Nenhum dado ou estrutura foi alterado pela verificação.
O primeiro processo saiu após erro de acesso ao buffer do console. A repetição com $ProgressPreference='SilentlyContinue' apenas na sessão e scripts/local.ps1 -SemBuild -Porta 8080 -MensagemEsperada 'Olá, jovem!' passou. Logs locais em .cache/local/8080/20261223-112109-209-18092. Não presumir persistência do serviço.
