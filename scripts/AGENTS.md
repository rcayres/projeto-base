# Automação | regras locais
Leia a governança central e docs/tecnica/operacao.md. Informe antes de cada comando sua finalidade, texto, diretório e impacto. Use caminhos resolvidos pela raiz do script, aspas e parâmetros tipados. Nunca execute texto recebido como comando.
- Não persista PATH, credenciais, proxy ou configuração global. Restaure variáveis temporárias no finally. Filtre logs. Diferencie erro, bloqueio e sucesso por código de saída.
- Antes de escrita ou limpeza, valide destino, links e pertencimento ao escopo. Não sobrescreva projetos, reaproveite dados de outra raiz ou remova alterações do usuário. Valide destino e origem inclusive em simulações.
- Controle concorrência, porta, PID, caminho do JAR e versão. Identifique a finalidade e obtenha autorização antes de encerrar qualquer processo. Porta ocupada não autoriza encerramento.
- Valide sintaxe, falhas, diretórios com espaços e smoke test por instância. Um pacote não comprova disponibilidade.
