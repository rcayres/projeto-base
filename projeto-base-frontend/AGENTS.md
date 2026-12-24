# Frontend | regras locais
Leia a governança da raiz e docs/tecnica/contratos-api.md. Use Angular standalone, TypeScript estrito e SCSS. Organize por funcionalidade em src/app. Prefira estado local com signals e operações HTTP tipadas com URL relativa. Separe serviço de acesso quando houver reuso ou coordenação entre chamadas.
- Preserve navegação por teclado, foco visível, texto alternativo aplicável e anúncio de mudanças de estado. Verifique carregamento, vazio, erro, recuperação e telas estreitas.
- Não inclua segredos nos arquivos distribuídos. Sincronize proxy e porta do servidor. Valide erros sem revelar resposta interna.
- Use a CLI local. Preserve package-lock.json e o alinhamento de versões. Instalação, atualização e troca de bibliotecas exigem aprovação. Cubra componentes com Vitest e HttpTestingController e valide a interface real antes do aceite.
