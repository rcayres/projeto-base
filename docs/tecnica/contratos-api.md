# Contratos locais
| Operação | Sucesso esperado | Consumidor |
|---|---|---|
| GET /api/saudacao/{id} | 200, application/json, exemplo {"id":1,"descricao":"Bom dia!"} | Angular consulta o ID 1 |
| GET /api/saudacao | 200, application/json, campo mensagem com a mesma descrição do ID 1 | Compatibilidade |
| GET /actuator/health | 200 e campo status igual a UP quando saudável | Inicialização e smoke |
| GET / | HTML com app-root no pacote integrado | Navegador |

ID inteiro positivo. Texto da coluna ds_saudacao, sem substituição local. ID inválido 400, inexistente 404, falha interna 500 e indisponibilidade de recurso de dados durante a operação 503. O erro traz status, codigo, mensagem, path e correlationId. O cabeçalho X-Correlation-ID identifica a requisição. O cliente permite repetir a consulta após falha ou espera superior a 8 s. Não representa disponibilidade se o banco estiver indisponível na inicialização.
