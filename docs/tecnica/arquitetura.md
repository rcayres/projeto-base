# Arquitetura
Angular 22 standalone, TypeScript 6 estrito e SCSS. Funcionalidades em projeto-base-frontend/src/app. A tela usa signals e um serviço HTTP que consulta GET /api/saudacao/1. Falhas ou espera acima de oito segundos permitem nova consulta manual.
Spring Boot 4.2.0 com MVC, Actuator e Spring Data JPA. Pacotes sob br.com.rcayres.projetobase. Consulte a [ADR-002](adr/ADR-002.md).
O proxy de desenvolvimento encaminha /api/** à porta 8080. No pacote final o Spring serve a interface e a API na mesma origem. Antes de publicação defina exposição de endpoints, TLS e controles de acesso conforme o produto.

## Backend hexagonal desde 0.2.0
Desde 0.4.0, agrupe portas e adaptadores por responsabilidade e subdivida por funcionalidade ao crescer.
- domain contém objetos e invariantes de negócio. Saudacao rejeita texto nulo ou em branco.
- application/port/in define ConsultarSaudacaoUseCase.
- application/service implementa a operação e depende de SaudacaoRepositoryPort.
- adapter/in/rest reúne controller, dto, exception e filter.
- adapter/out/persistence mapeia o registro JPA para o domínio. A configuração local seleciona o schema.
- config conecta as portas e o caso de uso pelo Spring.

Mantenha domain e application compiláveis com o JDK puro. Não exponha tipos de transporte ou persistência nas portas. Crie portas de saída apenas quando houver dependências externas. Teste o caso de uso com uma implementação em memória e valide o contrato HTTP com SaudacaoHttpTest.

## Dependências da saudação

As setas contínuas indicam uso. As tracejadas partem de quem implementa o contrato.

```mermaid
flowchart TD
    UI[Angular] -->|GET /api/saudacao/1| WEB[SaudacaoController]
    WEB --> IN[ConsultarSaudacaoUseCase]
    USE[SaudacaoService] -. implementa .-> IN
    USE --> D[Saudacao]
    USE --> OUT[SaudacaoRepositoryPort]
    SOURCE[SaudacaoPersistenceAdapter] -. implementa .-> OUT
    SOURCE --> JPA[SaudacaoJpaRepository]
    JPA --> PG[(PostgreSQL)]
    CONFIG[SaudacaoConfig] --> USE
    CONFIG --> OUT
```

O Spring injeta o adaptador de persistência ao configurar o serviço. O domínio rejeita descrições vazias. O DTO externo não expõe a entidade JPA. O tratamento centralizado de erros inclui um identificador de correlação.

## Verificação automática

O Maven executa `HexagonalArchitectureTest` na fase `test`. O teste importa as classes compiladas da aplicação pela localização de `Application.class`, sem depender do nome da pasta de versão. A regra de núcleo admite apenas pacotes de domínio e aplicação e as famílias Java lang, math, time e util. Qualquer ampliação exige revisão. A lista de regras e limites está na [ADR-001](adr/ADR-001.md).
