# TECH-001 | implementação 0.3.0
21/12/2026. Reutilização do código de produção. Sem migração de dados ou alteração no contrato de saudação.

| CA | Mudança | Verificação |
|---|---|---|
| 01 | Governança central e local, agentes, modelos, estado e contexto | Conferência de perfis, artefatos e referências |
| 02 | Retrospectiva da HU-001 separando evidência e aceite | Conferir review, código e Surefire |
| 03 | ArchUnit em escopo test e ADR-001 | HexagonalArchitectureTest, incluindo caso negativo |
| 04 | scripts/novo.mjs e testes de geração | Simulação e instância temporária isolada |
| 05 | Versão no POM e metadados npm, porta explícita do Angular, scripts de diagnóstico e build | Conferência de versões, testes e comparação de recursos do JAR |
| 06 | Inicializador e smoke por instância, testes de primeira consulta e timeout | HTTP, navegador e logs |

Riscos residuais: seleção incorreta do PATH fora dos scripts, alteração do template sem atualizar a lista do gerador e diferenças de ambiente. Para regressão operacional, consultar docs/tecnica/operacao.md e usar pacote de referência validado. Sem histórico Git anterior, não presumir restauração do código via checkout. Preservar arquivos locais e reverter por alterações revisadas, nunca por limpeza global.
