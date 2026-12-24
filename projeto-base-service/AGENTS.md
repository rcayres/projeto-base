# Backend | regras locais
Leia primeiro a governança da raiz e docs/tecnica/arquitetura.md. Consulte as decisões em docs/tecnica/adr antes de alterar contratos ou dependências. JDK e versão de produto vêm do pom.xml.
- Agrupe por funcionalidade. Domínio Java puro. Casos de uso dependem de portas do núcleo. DTO HTTP e serialização ficam no adaptador de entrada. Adaptadores de saída implementam portas e a configuração Spring conecta implementações.
- Valide invariantes no domínio e formato na borda. Preserve contratos ou registre migração, consumidores afetados e reversão. Nunca retorne detalhes internos em erros.
- Para cada regra cubra sucesso e erro em testes isolados. Para cada alteração HTTP valide contrato e status com porta aleatória. Verifique a arquitetura e o empacotamento integrado. Não enfraqueça testes para aceitar dependência indevida.
- O Maven isolado pode empacotar uma interface antiga. Produza releases pelo build da raiz. Não adicione drivers, persistência ou bibliotecas sem autorização.
