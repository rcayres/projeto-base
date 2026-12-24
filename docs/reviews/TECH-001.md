# TECH-001 — Review de evolução estrutural
21/12/2026 | Orquestrador | Diagnóstico e planejamento apresentados na sessão. Autorização conjunta do usuário “todos itens aprovados” para o plano V2.0, fases 1–11. Permite validar localmente, criar e limpar testes temporários próprios, adotar ArchUnit e alinhar versão 0.3.0. Não constitui homologação. Não foi informado destino de publicação.
Decisão operacional: executar em paralelo apenas conjuntos de arquivos separados, com validação integrada pelo pai. Perfis representam papéis. Delegação depende da sessão de IA. Sem serviço de agentes residente.
Fase 1 | Governança principal e local, criação de demanda e ficha. Próximo controle: verificar perfis, referências e evidências antes do fechamento.

## Controles de 21/12/2026
Fase 2 | Delegação de perfis. Oito definições especializadas e pai na raiz. Atuação por instruções, sem registro autônomo de serviços.
Fase 3 | Pai. Overview como contexto permanente, status e changelog próprios. Aprovações e evidências detalhadas ficam nesta ficha.
Fase 4 | Analista e pai. Quatorze modelos para dezenove finalidades, guias técnicos e referências. Operação absorve execução local.
Fase 5 | Analista e pai. Backlog com estados, IDs, referências e registros retrospectivos HU-001. Não houve criação de aceite.
Fase 6 | Parecer do arquiteto delegado: preservar o núcleo hexagonal e as portas atuais. ADR-001. ArchUnit apenas em teste. A primeira importação trouxe classes de teste, corrigida pela origem de Application.class. Reteste aprovado. Rever obrigatoriedade da porta de saída se removida a saudação. Sem migração de dados.
Fase 7 | DevOps delegado. Helper compartilhado, diagnóstico, validação de versão e JAR, execução por instância, logs, hash e PID. Sem mudança permanente de PATH.
Fase 8 | Desenvolvedor delegado. Gerador com lista de inclusão, validação de parâmetros e raiz, simulação e testes em área temporária. Derivado testado estruturalmente sem build independente.
Fase 9 | Revisão independente e pai. Incorporadas a recusa de java.*, a verificação recursiva dos recursos Angular e a exigência de aprovação individual para paradas. Arquivos sensíveis excluídos por política. Sem auditoria completa de vulnerabilidades.
Fase 10 | Pai. Conferir docs/testes/TECH-001.md para evidências consolidadas. Git local bloqueado por permissão na criação de .git. Não houve commit, branch, tag ou publicação.

## Fase 11 · Review consolidada de 21/12/2026
Versão candidata local 0.3.0. O pacote em backend/target/0.3.0/base-0.3.0.jar e a cópia em entregas/base-0.3.0.jar correspondem ao SHA-256 `04A5AE898F797335F9948E51CB5F310A6A62CC9ADDC6931FEA50F834F4D1E01D`. Referência anterior 0.2.0 mantida. Procedimento em ../tecnica/operacao.md.

Rastreabilidade em [implementação](../implementacoes/TECH-001.md) e [testes](../testes/TECH-001.md). O comando ./scripts/local.ps1 -SemBuild -Porta 8080 iniciou a instância. Smoke repetido em http://127.0.0.1:8080 com /actuator/health, /api/saudacao, / e recurso JavaScript. Navegador confirmou a saudação via DOM e caixa visível. Sem evidência de screenshot. O aceite da versão 0.3.0 cabe ao usuário.

Pendências: repetir teste de junção Windows onde permitido, inicializar Git local quando houver acesso e confirmar homologação. Sem compilação do produto derivado e sem destino remoto especificado. As execuções desta demanda usaram subagentes coordenados na sessão. A árvore documental não instala agentes executáveis.

## Inventário de trabalho
Inventário relativo à consulta inicial por SHA-256, fora de caches, artefatos e dependências. Sem exclusões de arquivos originais. Os registros não incluem diretórios vazios.

### Criados (34)
- `CHANGELOG.md`
- `PROJECT_STATUS.md`
- `agentes/devops/AGENTS.md`
- `agentes/revisor_tecnico/AGENTS.md`
- `agentes/seguranca/AGENTS.md`
- `backend/src/test/java/br/com/projetobase/architecture/HexagonalArchitectureTest.java`
- `docs/backlog/README.md`
- `docs/backlog/TECH-001.md`
- `docs/implementacoes/HU-001.md`
- `docs/implementacoes/TECH-001.md`
- `docs/reviews/TECH-001.md`
- `docs/tecnica/adr/ADR-001.md`
- `docs/tecnica/ambiente.md`
- `docs/tecnica/contratos-api.md`
- `docs/tecnica/geracao.md`
- `docs/tecnica/infraestrutura.md`
- `docs/tecnica/seguranca.md`
- `docs/testes/HU-001.md`
- `docs/testes/TECH-001.md`
- `modelos/adr.md`
- `modelos/defeito.md`
- `modelos/demanda-tecnica.md`
- `modelos/epico.md`
- `modelos/impacto.md`
- `modelos/implantacao.md`
- `modelos/plano-execucao.md`
- `modelos/release-notes.md`
- `modelos/requisito-nao-funcional.md`
- `modelos/revisao-codigo.md`
- `scripts/AGENTS.md`
- `scripts/ambiente.ps1`
- `scripts/diagnostico.ps1`
- `scripts/novo.mjs`
- `scripts/testes/novo.test.mjs`

### Alterados (26)
- `.gitignore`
- `AGENTS.md`
- `Iniciar-Projeto.cmd`
- `README.md`
- `agentes/analista_negocio/AGENTS.md`
- `agentes/analista_testes/AGENTS.md`
- `agentes/arquiteto/AGENTS.md`
- `agentes/cliente/AGENTS.md`
- `agentes/desenvolvedor/AGENTS.md`
- `backend/pom.xml`
- `docs/backlog/HU-001.md`
- `docs/overview/projeto.md`
- `docs/reviews/HU-001.md`
- `docs/tecnica/arquitetura.md`
- `docs/tecnica/operacao.md`
- `frontend/angular.json`
- `frontend/package-lock.json`
- `frontend/package.json`
- `frontend/src/app/saudacao/saudacao.spec.ts`
- `modelos/historia.md`
- `modelos/implementacao.md`
- `modelos/review.md`
- `modelos/testes.md`
- `scripts/build.ps1`
- `scripts/local.ps1`
- `scripts/smoke.ps1`

## Comandos e execução
Na raiz, inventário com Get-Location, Get-ChildItem, Get-Content, Get-FileHash, Test-Path e Select-String. Alterações controladas de arquivos e conferência de referências. Consulta à instalação do usuário, diagnóstico PowerShell e análise sintática. Maven test-compile e test com cache local, Node --check e --test para o gerador, simulação --dry-run e testes temporários. git init --initial-branch=main recusado. Build integrado com ./scripts/build.ps1 -Offline (npm test, npm run build e mvn clean verify). Configuração permanente proposta no AGENTS.md, seção Ciclo de referência por HU. O usuário decide se a incorpora também nas instruções externas da plataforma.
