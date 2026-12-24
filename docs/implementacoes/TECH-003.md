# TECH-003 — Implementação em 24/12/2026
- CA01: diretórios residuais vazios de main e test removidos. Pacotes sob br.com.rcayres.projetobase. Fontes e testes reposicionados.
- CA02: ConsultarSaudacaoUseCase virou ConsultarSaudacaoPortIn e SaudacaoRepositoryPort virou SaudacaoRepositoryPortOut. A edição local da assinatura foi mantida. ArchUnit distingue interfaces por sufixo.
- CA03: Legado e Erro extraídos para SaudacaoLegadoResponse e ErroResponse. ID continua em path variable. Sem alterações em JSON, Angular ou PostgreSQL.
- CA04: scripts/novo.mjs usa os novos caminhos de fontes e testes.
Ver [ADR-003](../tecnica/adr/ADR-003.md), [testes](../testes/TECH-003.md) e [review](../reviews/TECH-003.md).

## 24/12/2026 · Correção do CA03 após revisão

A revisão identificou que a extração do DTO alterou a mensagem HTTP 500 para “ErroResponse interno.”. O método `GlobalExceptionHandler.inesperado` voltou a responder “Erro interno.”. O cenário `/3` de `SaudacaoHttpTest` agora compara o campo JSON `mensagem` com o texto original, além de verificar o status, a correlação e a ausência de detalhes privados.
