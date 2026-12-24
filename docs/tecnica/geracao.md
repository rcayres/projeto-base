# Criar um produto independente

Na raiz do modelo, use Node 24.24.0 ou a versão compatível definida na documentação de ambiente. Escolha uma pasta local inexistente, fora da raiz, cujo diretório pai já exista. Verifique que esse destino está autorizado e que ninguém está modificando o modelo ou o diretório pai. O gerador não instala dependências, não inicia servidores e não cria um repositório Git.

## Planejar

Exemplo no PowerShell, com uma pasta irmã como destino. Revise o caminho em $destino antes da execução.

```powershell
$destino = Join-Path (Split-Path (Get-Location).Path) 'Viagens do Sul'
$opcoes = @('--nome','Viagens do Sul','--id','viagens','--group-id','br.com.exemplo',
  '--artifact-id','viagens-api','--package','br.com.exemplo.viagens','--porta-backend','8082',
  '--porta-frontend','4202','--versao','0.1.0','--destino',$destino)
node ./scripts/novo.mjs @opcoes --dry-run
```

Confira os arquivos listados e confirme o produto com o usuário. Nome, id, group-id e destino são obrigatórios. O artifact-id padrão é `<id>-service` e o pacote herda o group-id quando omitido. Use letras ASCII minúsculas, números e hífen em IDs técnicos. Group ID e pacote exigem dois ou mais segmentos Java minúsculos. A versão inicial padrão é 0.1.0, no formato X.Y.Z. Portas padrão 8080 e 4200, distintas entre 1024 e 65535. A geração valida a configuração das portas. A disponibilidade real é conferida ao iniciar a aplicação.

O exemplo gera as pastas `viagens-service/` e `viagens-frontend/`. O nome do projeto Angular, pacote npm e saída em dist usam `viagens-frontend`. O artifact-id personalizado `viagens-api` define o nome do aplicativo Spring e do JAR, sem renomear a pasta do serviço. Mantenha um único diretório por sufixo para os scripts de operação.

## PostgreSQL do produto

Provisione um banco e schema independentes antes de executar o perfil local. O gerador não conecta ao PostgreSQL, não cria registros nem transporta o arquivo local do template. O serviço espera uma tabela `tb_saudacao` com chave primária `id` e descrição `ds_saudacao`, compatíveis com a entidade JPA, e o ID 1 disponível para a demonstração. A aplicação valida o schema sem criar tabelas. Alterações de estrutura ou dados exigem aprovação própria.

Em uma sessão dedicada ao novo produto, configure `DB_URL` (URL JDBC apontando ao banco autorizado), `DB_SCHEMA` e `DB_USER` com acesso de leitura. Informe `DB_PASSWORD` de modo protegido, pelo prompt do inicializador ou ambiente privado. Não passe senhas ao gerador, não versione credenciais nem reutilize o ambiente de outro projeto. Confira o registro 1 com o valor retornado por `GET /api/saudacao/1` antes de homologar a tela.

## Gerar após aprovação

```powershell
node ./scripts/novo.mjs @opcoes
```

A lista de inclusão em scripts/novo.mjs é fechada. Ao alterar código, perfis ou scripts do modelo, revise a lista e seus testes. O processo mantém a saudação de demonstração, reescreve nomes, pacotes e portas e cria status, changelog e contexto do novo produto. O derivado não herda histórico, aprovações, diretórios gerados ou o próprio gerador. A verificação por padrões de segredos é preventiva e limitada. Revise os arquivos permitidos antes de copiar uma base personalizada.

A criação do destino é exclusiva. Se uma falha de escrita deixar uma pasta parcial, confira o relatório, identifique os arquivos, obtenha autorização para limpeza e nunca reutilize essa pasta automaticamente. A reversão afeta somente o produto novo. Em uma nova sessão na raiz gerada, leia AGENTS.md e PROJECT_STATUS.md, confirme o contexto e autorize separadamente instalação, build e execução. Valide API, tela e logs antes do aceite.

## Verificação do gerador

Execute `node --test scripts/testes/novo.test.mjs` após autorização. O teste cria em .cache uma origem temporária com arquivos de teste e um produto irmão, verifica conteúdo, simulação e recusas e remove só a pasta temporária que reservou. Não realiza build do produto gerado.
