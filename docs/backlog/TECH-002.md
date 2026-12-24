# TECH-002 — projeto-base e saudação pelo PostgreSQL
Aprovada em conjunto após correções do destino. Complexidade alta. Prioridade alta. Versão prevista 0.4.0.
Objetivo: apresentar na tela o conteúdo real da saudação de chave 1. Preservar o núcleo hexagonal e a capacidade de gerar projetos isolados.
- CA01: o produto projeto-base possui módulos projeto-base-service e projeto-base-frontend, ID Maven br.com.rcayres e pacote Java br.com.rcayres.projetobase.
- CA02: com uma tabela existente, a API consulta exclusivamente por ID positivo e mantém o endpoint sem ID consultando a chave 1.
- CA03: tratar 400, 404, 500 e 503 sem expor internals. A resposta deve ter identificação da requisição.
- CA04: ao abrir a tela, exibir ds_saudacao do ID 1 e permitir nova tentativa em falha.
- CA05: validar geração isolada, arquitetura, testes, build e integração real.
Fora de escopo: DDL, escrita de registros, criação de banco, alteração de privilégios, instalação de servidor PostgreSQL e deploy externo. Dependência: destino confirmado com registro 1. Risco: instâncias locais com catálogos divergentes.
23/12/2026 | Em testes | Consultar ../reviews/TECH-002.md para situação da integração.
23/12/2026 | Em testes → Bloqueada | Orquestrador. Build aprovado, destino de banco divergente. Aguardar confirmação do usuário para teste real do ID 1.
23/12/2026 | Bloqueada | Destino confirmado via JDBC em db_rcayres, schema projeto_base. A tabela tb_saudacao está vazia. Retomar CA02, CA04 e CA05 quando houver saudação com ID 1 e descrição preenchida.
23/12/2026 | Em review | Usuário cadastrou ID 1. Integração real aprovada em teste local (PID 23272). Aguardar aceite.
