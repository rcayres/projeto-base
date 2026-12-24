# PostgreSQL local
Perfil local. Consulte o destino em projeto-base-service/src/main/resources/application-local.yml. DB_URL é a URL JDBC completa, DB_SCHEMA define o schema padrão do Hibernate e DB_USER identifica o usuário. Se a URL especificar currentSchema, mantenha-o coerente com DB_SCHEMA. Não registre a senha. O inicializador aceita DB_PASSWORD ou pede a senha de modo protegido.
Destino local confirmado em 23/12/2026 — jdbc:postgresql://localhost:5432/db_rcayres?currentSchema=projeto_base. A tabela projeto_base.tb_saudacao tem chave primária id e coluna ds_saudacao. O teste integrado exige ID 1 com descrição preenchida. O usuário de operação deve preferencialmente ter apenas CONNECT, USAGE no schema e SELECT na tabela.
Consulta de conferência na conexão local indicada acima:
```sql
BEGIN READ ONLY;
SELECT current_database(), current_schema();
SELECT id, ds_saudacao FROM projeto_base.tb_saudacao WHERE id = 1;
ROLLBACK;
```
Spring Data JPA expõe somente findById. Hikari e a transação do adaptador são de leitura. Hibernate usa validate. Spring SQL init e Flyway permanecem desativados. Não executar repair, baseline, migrate ou inserts. Cada produto derivado precisa de destino próprio.
