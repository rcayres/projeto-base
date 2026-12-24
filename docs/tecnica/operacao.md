# Operação
Use PowerShell 7 na raiz, JDK 27, Maven 3.10.3, Node 24.24 e npm 11.21.3. Confira java -version, javac -version, mvn.cmd -v e node -v.
Execute ./scripts/build.ps1 com acesso ao npm e Maven Central. Guarde o package-lock.json gerado no primeiro build. O script testa, compila e inclui o Angular no JAR executável. Registre o SHA-256 e a versão antes de promover o pacote.
## Procedimento local
Para a versão 0.4.0 confirme o [banco de dados](banco-dados.md) e o perfil local. O inicializador solicita DB_PASSWORD sem eco quando necessário. O smoke compara a descrição do ID 1 com a resposta legada. Para validar o conteúdo, informe em -MensagemEsperada o valor conferido na consulta autorizada.
1. Confira as ferramentas com `./scripts/diagnostico.ps1 -Porta 8080`. Use `-SemInstalar` para verificar os pacotes locais contra o lockfile. A porta de referência vem de projeto-base-frontend/proxy.json, a do Angular de projeto-base-frontend/angular.json.
2. Autorize a instalação antes do build padrão (npm ci substitui node_modules). Com a instalação já pronta, `./scripts/build.ps1 -SemInstalar` permite downloads Maven. Com ambos os caches, `./scripts/build.ps1 -Offline` executa testes e empacota sem instalação npm e com Maven offline. A UI é compilada antes do Maven para que o JAR inclua os arquivos atuais. Não use cache de outra raiz.
3. Execute `./scripts/local.ps1 -SemBuild` ou `.\Iniciar-Projeto.cmd`. Para outra porta, use `./scripts/local.ps1 -SemBuild -Porta 8081` ou `.\Iniciar-Projeto.cmd 8081`. O monitor usa uma cópia do pacote para liberar a próxima compilação. Mantém-se vinculado à sessão. Não há serviço persistente do Windows.
4. Em outro terminal rode `./scripts/smoke.ps1 -BaseUrl http://127.0.0.1:8080`, ajustando a porta. Uma saudação configurada pode ser verificada por `-MensagemEsperada`. Consulte PID, início UTC, caminho do JAR, hash, estado e logs em `.cache/local/<porta>/<instância>/`. Compare com o processo e a escuta atuais. Registro antigo não comprova disponibilidade.
5. Abra a URL local, confira a mensagem e valide o foco por teclado. Para simular falha selecione apenas a requisição da API no bloqueio de rede do navegador de teste, recarregue a tela, retire o bloqueio e acione Tentar novamente. Registre o resultado real. Não encerre o servidor de outro projeto.
6. Para parada manual autorizada, identifique a instância e use Ctrl+C no terminal proprietário. Confira PID, horário, caminho e porta após a ação. Quando o monitor sai, o Java pode continuar. Não encerre automaticamente processo por nome ou porta.

## Reversão
Valide o hash do pacote anterior em docs/reviews/HU-001.md. Para avaliar a versão anterior sem trocar a atual, selecione outra porta livre e use o JDK 27 com `java -jar projeto-base-service/target/0.2.0/base-0.2.0.jar --server.address=127.0.0.1 --server.port=8081` quando esse pacote existir. Para substituir a instância, autorize a parada da instância identificada e valide o pacote anterior e sua configuração. Repita health, contrato, página e logs.

## Implantação remota
Antes de qualquer parada ou reinício, identifique serviço, processo, finalidade, ambiente e impacto. Obtenha autorização específica para a intervenção e a janela. A aprovação de um build local não se estende a outro ambiente.
Para ambiente remoto registre alvo, aprovação, versão anterior e configuração externa. Preserve o JAR anterior, confira o hash do novo no destino e reinicie o serviço do ambiente com o novo JAR. Execute ./scripts/smoke.ps1 -BaseUrl https://seu-host e confirme a página. Se falhar, restaure o pacote e configuração anteriores, reinicie, repita as verificações e registre o incidente. Na primeira publicação retire o serviço de tráfego em caso de falha. Não há provedor configurado.



