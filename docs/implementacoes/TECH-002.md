# TECH-002 — Implementação
CA01: módulos renomeados, metadados frontend, POM, saída de build e scripts ajustados. A raiz física da sessão foi preservada.
CA02: SaudacaoController → ConsultarSaudacaoUseCase → SaudacaoService → SaudacaoRepositoryPort → SaudacaoPersistenceAdapter → SaudacaoJpaRepository.findById. Mapeamento pelo SaudacaoMapper. O domínio preserva a descrição sem trim.
CA03: GlobalExceptionHandler e CorrelationIdFilter. helpers e security reservados, sem ativar autenticação. Nenhum segredo embarcado.
CA04: modelo, componente e serviço Angular específicos. CA05: atualizados ArchUnit, testes HTTP com repositório substituto, testes de serviço e mapper, gerador e smoke.
Consultar ../tecnica/adr/ADR-002.md e ../testes/TECH-002.md. Para recuperar a versão anterior, preferir entregas/base-0.3.0.jar após conferir o hash da TECH-001. Backup local .cache/TECH-002-antes.zip contém 82 arquivos anteriores. Rever diferenças antes de qualquer restauração, sem sobrescrever trabalho local.
