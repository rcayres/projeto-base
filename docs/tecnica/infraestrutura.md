# Topologia e limites
O produto roda localmente em Windows. PostgreSQL local. Sem provedor externo, contêiner, fila ou serviço de IA residente. As instruções de agentes dependem do ambiente de execução.

```mermaid
flowchart TD
    B[Navegador] -->|Desenvolvimento| N[Angular 4200]
    N -->|Proxy /api| J[Spring Boot 8080]
    B -->|Pacote integrado| J
    J --> S[Recursos estáticos Angular]
    J --> C[API e saúde]
```

Portas de referência: 4200 para ng serve e 8080 para API e JAR. 8081 foi usada como alternativa. Alterar a porta do JAR não redireciona o proxy de desenvolvimento automaticamente. Em modo integrado a API é relativa à origem da página. Confirme escuta e processo em cada execução.
O artefato é projeto-base-service/target/<versão>/<artifactId>-<versão>.jar. Diretórios target, dist, node_modules e .cache são locais. Reserve entregas para pacotes verificados e mantenha SHA-256 fora do binário. Não copie logs e caches para outras raízes.
Qualquer destino futuro requer URL, credenciais externas, política de TLS, saúde, capacidade, monitoramento, responsável e plano de retorno antes da implantação.

