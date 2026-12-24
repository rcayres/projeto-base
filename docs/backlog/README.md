# Backlog e rastreabilidade

Uma demanda ocupa um arquivo `docs/backlog/<ID>.md` durante todo o ciclo. Consulte os IDs existentes, escolha o próximo número livre por prefixo (mínimo de três dígitos) e confira a disponibilidade imediatamente antes da criação. Não reutilize IDs, mova arquivos por estado ou recrie demandas canceladas. A criação não inicia execução. Em caso de ambiguidade, o Orquestrador lista as opções e pede a seleção.

## Identificadores e modelos

| Prefixo | Uso | Modelo na pasta modelos/ |
|---|---|---|
| EPIC | Iniciativa com demandas filhas | [epico.md](../../modelos/epico.md) |
| HU, FEAT | História, melhoria ou funcionalidade | [historia.md](../../modelos/historia.md) |
| BUG | Defeito | [defeito.md](../../modelos/defeito.md) |
| TECH, DEBT, SPIKE | Demanda técnica, dívida ou investigação | [demanda-tecnica.md](../../modelos/demanda-tecnica.md) |
| ARCH, INFRA, SEC | Arquitetura, infraestrutura ou segurança | [demanda-tecnica.md](../../modelos/demanda-tecnica.md) |
| RNF | Requisito não funcional | [requisito-nao-funcional.md](../../modelos/requisito-nao-funcional.md) |
| ADR | Decisão em `docs/tecnica/adr/ADR-NNN.md` vinculada à demanda | [adr.md](../../modelos/adr.md) |

Use o mesmo ID nas pastas de implementação, testes e review. Substitua marcadores como HU-NNN pelo ID real. Nos campos obrigatórios, indique explicitamente o que está pendente, com responsável, ou justifique a inaplicabilidade. Omitir campos opcionais é permitido. Não invente datas, versões, resultados ou aprovações.

## Estados e transições

1. **Backlog** — demanda cadastrada com objetivo e responsável.
2. **Em análise** — avaliar valor, contexto e limites.
3. **Em refinamento** — detalhar regras, critérios, dependências, riscos e impacto de arquitetura.
4. **Aguardando aprovação** — informar decisão necessária, etapa de origem e destino pretendido. Usar também entre quaisquer outras etapas sem autorização.
5. **Pronta para desenvolvimento** — requisitos de entrada da governança atendidos e escopo aprovado.
6. **Em desenvolvimento** — implementar, verificar e registrar alterações.
7. **Em revisão técnica** — examinar código, riscos e evidências.
8. **Em testes** — validar critérios e regressões. Conduzir a homologação aplicável com o usuário e registrar o resultado antes de avançar.
9. **Em documentação** — atualizar registros e referências.
10. **Em review** — consolidar evidências, aceite, pendências e decisão de entrega.
11. **Pronta para release** — verificar pacote e critérios aplicáveis. Publicar exige autorização própria para o alvo.
12. **Concluída** — cumprir os critérios de conclusão do escopo aprovado, incluindo implantação verificada apenas quando esta integrar a demanda.

**Bloqueada** exige motivo e condição de desbloqueio. **Suspensa** exige decisão de pausa e condição de retomada. **Cancelada** encerra o trabalho com justificativa. **Reaberta** identifica falha ou mudança, retorna à etapa afetada e exige nova validação. Preserve evidências e histórico. Retomar somente após resolver a causa e confirmar a autorização. Em caso de falha, retornar à etapa responsável e repetir os testes afetados.

## Controle e evidências

Só o Orquestrador controla transições e mantém a [review](../../modelos/review.md). Cada avanço exige aprovação humana explícita, individual ou conjunta com limites registrados. Mudança de escopo invalida autorizações afetadas. Etapas inaplicáveis exigem justificativa na review. Em cada transição, registrar no histórico da demanda a data, estado anterior e novo, responsável, motivo, referência à evidência e aprovação, e próximo passo. O status corrente deve concordar com o último evento.

Vincule [impacto](../../modelos/impacto.md), [plano](../../modelos/plano-execucao.md) e [revisão de código](../../modelos/revisao-codigo.md) à review como seções quando suficientes. Relacione CA01 → [implementação](../../modelos/implementacao.md) → cenário e [evidência](../../modelos/testes.md) → decisão → versão. Mantenha IDs de critérios estáveis e acrescente retestes. Para releases, vincule [notas](../../modelos/release-notes.md) e, quando aplicável, [implantação e rollback](../../modelos/implantacao.md).
