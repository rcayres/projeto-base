# <ID> — Implantação e rollback

## Obrigatórios
- Ambiente, responsável, janela, versão atual, alvo, pacote e SHA-256
- Autorização humana específica para o ambiente e limites, inclusive para reversão e encerramento de processos
- Dependências, dados afetados, cópia de segurança e disponibilidade da versão anterior
- Sequência de comandos com diretório, finalidade, impacto e verificações antes e depois
- Processo, porta, serviços, URLs, resultados HTTP, smoke test e logs sem segredos
- Condições de parada, responsável pela decisão, plano de comunicação e histórico

## Plano de rollback obrigatório
- Gatilho e prazo máximo para decidir
- Pacote, configuração e dados a restaurar, comandos e ordem
- Na primeira implantação, retirada de tráfego e plano de contingência
- Critérios de recuperação, evidências e escalonamento caso falhe

## Opcionais
Implantação gradual e indicadores adicionais. Registrar o resultado na review.
