# TECH-003 — Em review

## 24/12/2026 · Retomada autorizada · Orquestrador

O usuário respondeu “aprovado” às seis etapas de correção, validação, documentação e commit local. Mantida a homologação informada anteriormente. Sem autorização para push, merge ou publicação.

- CA03 · O desenvolvedor restaurou “Erro interno.” em GlobalExceptionHandler e incluiu a leitura do campo JSON mensagem para /3 em SaudacaoHttpTest. O revisor técnico independente confirmou a correspondência com 72cc874. O teste HTTP passou com repositório simulado, sem acesso ao PostgreSQL.
- CA01–CA04 · PowerShell 7 indisponível no PATH. npm test bloqueado pelo esbuild (spawn EPERM), elevação do build recusada. Sem nova compilação ou suíte Angular. Frontend sem mudanças no Git. O Orquestrador executou Maven offline test e clean verify com cache local (12/12) e node --test scripts/testes/novo.test.mjs (9/9). Conferidos por SHA-256 HTML, JS e CSS da saída Angular existente contra o pacote anterior e o novo.
- JAR 0.4.0 em projeto-base-service/target/0.4.0/projeto-base-service-0.4.0.jar · SHA-256 5AE23885C4C704132E369894859EBFF8FC33B4DE86BFB5796CD70BF3912CA1D6. O smoke histórico refere-se ao pacote anterior. Antes de promover, repetir build Angular e smoke integrado em ambiente autorizado.
- Escopo local · Pacotes Java e testes movidos, portas renomeadas, DTOs extraídos, configuração, ArchUnit, gerador, instruções do backend e documentação atualizados. Inventário reproduzível após o commit com git show --name-status --find-renames no commit da TECH-003. Configurações de IDE e Codex preservadas fora do índice.

O analista de testes independente conferiu o teste de regressão, os relatórios e o hash, registrou as evidências e recomendou o commit local. Próximo passo autorizado: conferir o índice e gravar o commit na branch exclusiva.

## Histórico · Bloqueio na revisão do CA03

## 24/12/2026 · Preparação do commit local · Orquestrador

O usuário confirmou a homologação da TECH-003 e respondeu “aprovado” ao plano de preparação e commit local sem push ou merge. Branch criada com `git switch -c refactor/tech-003-organizacao-pacotes` a partir de develop (72cc874). Configurações locais excluídas do escopo.

- CA01 e CA02 · Revisor técnico independente confirmou a organização dos pacotes e portas por inspeção. Segurança não identificou credenciais aparentes nos candidatos.
- CA03 · Ambos os revisores sinalizaram alteração na resposta 500. O Orquestrador confirmou com git show HEAD e leitura de exception/GlobalExceptionHandler.java que “Erro interno.” passou a “ErroResponse interno.”. O cenário /3 em controller/SaudacaoHttpTest.java verifica o status sem validar essa mensagem. A evidência anterior não cobre a regressão.
- CA04 · Reteste local autorizado com `node --test scripts/testes/novo.test.mjs` fora da sandbox. Nove aprovações, nenhuma falha ou omissão, incluindo a junção física. Sem build separado do derivado. Get-FileHash confirmou o SHA-256 do JAR 0.4.0 registrado abaixo.

Em review → Bloqueada. Preparação interrompida antes de git add. Aguardar autorização para restaurar a mensagem, acrescentar teste de regressão, repetir revisão e QA e retomar o commit local.

## Histórico · Revisão inicial
24/12/2026 · develop · 0.4.0 · Plano de 12 etapas aprovado em conjunto. Orquestrador em execução sequencial, sem revisão independente. Aceite humano pendente.
[Demanda](../backlog/TECH-003.md) · [ADR](../tecnica/adr/ADR-003.md) · [Implementação](../implementacoes/TECH-003.md) · [Testes](../testes/TECH-003.md)
Reorganizados pacotes, testes e gerador. Atualizados AGENTS do backend, arquitetura, overview, histórico e status. Sem alterações de banco ou dependências. Sem commit ou publicação.
JAR projeto-base-service/target/0.4.0/projeto-base-service-0.4.0.jar com SHA-256 C79302B3D495D1960A6974631453987542F5850AA5FE5BED54C0AC030FAE8213. A porta 8080 estava indisponível. Validação local em http://127.0.0.1:8081/ sem parar processos existentes. Encerrar no terminal responsável com Ctrl+C e verificar o PID antes de reiniciar com Iniciar-Projeto.cmd 8081.
Para reverter, comparar os 27 arquivos de .cache/TECH-003-antes.zip com o trabalho atual. Restaurar em conjunto após autorização, retirar apenas os novos caminhos desta demanda e recompilar. A cópia em entregas não foi substituída.
