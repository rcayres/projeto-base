# Ambiente de referência do template
Inventário local em 21/12/2026. Windows 26H2 build 26300.10251 e PowerShell 7.7.0. Não grave caminhos pessoais nos projetos derivados.

| Ferramenta | Configuração do usuário ou projeto | Verificação |
|---|---|---|
| JDK | 27.0.1.1 | JAVA_HOME deve conter bin/java e bin/javac. O POM compila para 27. |
| Maven | 3.10.3, sem wrapper | MAVEN_HOME deve conter bin/mvn.cmd. Cache do script em .cache/maven. |
| Node e npm | 24.24.0 e 11.21.3 | NODE_HOME aponta à pasta dos executáveis. |
| Angular | Core 22.3.4, CLI e build 22.3.2 | CLI local em frontend. TypeScript 6.0.3, RxJS 7.8.2. |
| Testes | Vitest 4.1.12, jsdom 29.1.1, Jupiter 6.1.3 e Surefire 3.6.1 no cache | Confirme o relatório atual antes de concluir. |
| Spring | Boot 4.2.0, Framework 7.1.0 no pacote 0.2.0 | Verifique projeto-base-service/pom.xml. |
| Git | 2.49.0.1 prioritário no inventário | Não é requisito para executar o JAR. |

A sessão do diagnóstico herdava Java 8, JAVA_HOME obsoleto, Node 24.14.1 e npm 11.11.0. Não use esse conjunto. Priorize a configuração de usuário validada ou um terminal atualizado. Para Angular 22 na linha Node 24, mínimo 24.15.0 e TypeScript de 6.0 até antes de 6.1. Spring Boot 4.2 aceita Java 17–27 e Maven 3.6.3+, porém este código pede JDK 27.
Consulte [Angular](https://angular.dev/reference/versions) e [Spring Boot](https://docs.spring.io/spring-boot/system-requirements.html) ao mudar versões. O primeiro build pode precisar de npm e Maven Central. Verifique proxy e certificados sem desabilitar TLS. Docker é opcional. A execução local requer PostgreSQL.

