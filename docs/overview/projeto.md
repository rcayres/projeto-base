# projeto-base
Modelo de aplicação web independente. O visitante consulta uma saudação da API e pode repetir a consulta após falha. O usuário validou visualmente a versão 0.1.0 da HU-001. A versão 0.2.0 adota arquitetura hexagonal no backend.
A cada cópia, defina cliente, público, problema, indicador de sucesso, glossário, ambientes e responsáveis. Comece com backlog e registros próprios.

## Contexto permanente
Usuário principal do template: desenvolvedor que coordena demandas com assistência de IA e valida cada etapa autorizada. O exemplo de saudação permite verificar integração e recuperação de falhas. Sucesso significa gerar um produto isolado, reproduzir testes e rastrear cada critério sem depender do histórico de conversa.

Raiz única por produto. AGENTS.md e agentes/ orientam o trabalho. Demandas, decisões e evidências vivem em docs/. Modelos ficam em modelos/. Desde a TECH-002, projeto-base-service consulta pelo ID 1 uma tabela existente no PostgreSQL por Spring Data JPA. O módulo projeto-base-frontend exibe a descrição via API relativa. Scripts PowerShell cuidam da operação no Windows. Node é utilizado na geração. Não há autenticação de usuários, serviço de IA permanente nem provedor remoto definido.

Consulte ../tecnica/arquitetura.md, ambiente.md, infraestrutura.md, contratos-api.md, operacao.md e seguranca.md no mesmo diretório técnico. O estado transitório pertence a PROJECT_STATUS.md na raiz. Termos: HU é história de usuário, CA é critério de aceitação e ADR registra uma decisão arquitetural.


## Organização do backend
TECH-003 mantém o núcleo hexagonal com port, model e service. O controller usa PortIn e o adaptador em repository implementa PortOut. Consulte a [arquitetura](../tecnica/arquitetura.md).
