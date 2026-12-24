# TECH-003 — Organização dos pacotes Java
Estado: em review. Homologação confirmada pelo usuário.
24/12/2026 · 0.4.0 · Plano conjunto aprovado pelo usuário.
Objetivo: localizar classes por responsabilidade e eliminar a árvore residual.
- CA01: pacotes de produção e teste sob br.com.rcayres.projetobase, sem in/out.
- CA02: portas e DTOs identificados por sufixo, núcleo isolado por ArchUnit.
- CA03: preservar contratos, consulta do ID 1 e tela Angular.
- CA04: gerar derivados com a nova estrutura e compilar o pacote integrado.
Sem mudanças de banco, dependências, versão ou publicação. Acompanhar em [review](../reviews/TECH-003.md).

24/12/2026 · Orquestrador · Em review → Bloqueada. Durante a preparação autorizada do commit local, a revisão detectou mudança na mensagem HTTP 500 (CA03). Aguardar autorização para correção, teste de regressão e nova revisão. Histórico e evidências na review.

24/12/2026 · Orquestrador · Bloqueada → Em desenvolvimento → Em revisão técnica → Em testes → Em documentação → Em review. Usuário aprovou em conjunto a correção CA03, retestes, revisão, documentação e commit local. Mensagem restaurada e coberta pelo teste HTTP. Limites do build registrados na review. Sem autorização para push ou merge.
