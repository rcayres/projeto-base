# Histórico do produto

## Não publicado · TECH-003 · 24/12/2026
- Reorganização dos pacotes Java e do gerador. Atualizar imports de consumidores Java conforme ADR-003. Contratos HTTP preservados. Versão mantida em 0.4.0.

## 0.4.0 em validação · TECH-002 · 23/12/2026
- Módulos projeto-base-service e projeto-base-frontend, raiz lógica projeto-base, pacote br.com.rcayres.projetobase. Atualizar referências de IDE e scripts externos.
- GET /api/saudacao/{id} e consulta do registro 1 no Angular. O endpoint legado permanece. O perfil local agora depende de PostgreSQL e credencial externa, sem criação de tabelas. Consulte docs/tecnica/banco-dados.md.
Versões seguem SemVer. Registre mudanças incompatíveis, remoções, correções e segurança quando aplicáveis. Relacione cada item à demanda e mantenha o detalhe técnico na review.

## 0.3.0 · 21/12/2026 · TECH-001 · candidata local
- Governança 2.0, perfis, recuperação de contexto, documentação, controles de arquitetura e automação de projetos independentes.
- Mudanças de scripts e validação local em docs/reviews/TECH-001.md. Sem publicação remota registrada.
- Correções de seleção de ferramentas, isolamento de logs e pacote por instância, verificação de versão e de conteúdo do JAR. Novos comandos e gerador explicados no README e em docs/tecnica/geracao.md.
- Segurança: recusa de sobrescrita, pacotes Java reservados, links e conteúdo suspeito. A proteção contra junção real precisa de reteste no Windows. Sem mudança no contrato HTTP. Ao encerrar o monitor confira a instância, pois o script deixou de forçar a finalização do Java.

## 0.2.0 · 21/12/2026 · HU-001
Refatoração para portas e adaptadores. O contrato de consulta permaneceu estável. Saída do Maven passou a usar diretório por versão.

## 0.1.0 · 21/12/2026 · HU-001
Primeira aplicação demonstrada com Angular, API de saudação, recuperação de falha e pacote executável. Datas das entradas históricas correspondem às validações registradas na review.
