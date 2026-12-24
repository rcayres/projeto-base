# TECH-001 — Adequação estrutural e governança V2.0
**Estado atual** Aguardando aprovação · **Prioridade** alta · **Complexidade** alta · **Versão candidata** 0.3.0

## Contexto e valor
Reutilizar a base em produtos independentes, evitando deriva arquitetural, perda de aprovações e cópia de dados entre projetos. A evolução adapta a raiz atual e preserva a experiência da HU-001.

## Escopo aprovado
1. Governança e regras locais. 2. Nove perfis. 3. Estado e histórico. 4. Documentação e modelos. 5. Rastreabilidade. 6. Validação hexagonal. 7. Scripts. 8. Gerador. 9. Segurança e testes. 10. Build e execução local. 11. Review.
Fora do escopo técnico imediato ficam serviço autônomo de IA, banco, Docker, CI/CD e publicação sem destino definido. Dependências incluem JDK, Node, Maven e repositórios de pacotes. Riscos principais são vazamento entre cópias, colisão de portas e regressão do build.

## Critérios de aceitação
- CA01 Dada uma sessão nova, ao ler as fontes de contexto é possível identificar papel, aprovação, limites e próximo passo.
- CA02 Dada a HU-001, cada critério remete a código e evidência com limitações explícitas.
- CA03 Dado o núcleo, a verificação arquitetural rejeita dependências proibidas e preserva o contrato HTTP.
- CA04 Dado destino novo, o gerador produz uma raiz independente. Destino existente deve permanecer intacto.
- CA05 Dadas as ferramentas compatíveis, a rotina de build testa, empacota e identifica a versão única com SHA-256.
- CA06 Dado o pacote, validar porta, processo, API, interface e logs localmente. Aceite humano separado.
- RNF01 Sem alterações globais, credenciais ou resíduos de histórico em produtos derivados. Sem publicação sem alvo.

## Histórico
21/12/2026 — Diagnóstico apresentado. Usuário autorizou as fases em conjunto com “todos itens aprovados”. Acompanhar decisões em ../reviews/TECH-001.md.
21/12/2026 — Orquestrador, autorização conjunta. Em desenvolvimento → Em revisão técnica → Em testes → Em documentação → Em review → Aguardando aprovação. Evidências em ../testes/TECH-001.md. Git e junção física bloqueados. Próxima decisão: homologação da versão candidata.
