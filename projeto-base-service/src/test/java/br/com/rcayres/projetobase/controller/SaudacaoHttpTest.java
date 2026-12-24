package br.com.rcayres.projetobase.controller;

import br.com.rcayres.projetobase.Application;
import br.com.rcayres.projetobase.entity.SaudacaoEntity;
import br.com.rcayres.projetobase.repository.SaudacaoJpaRepository;
import java.net.URI;
import java.net.http.*;
import java.time.Duration;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.dao.DataAccessResourceFailureException;
import tools.jackson.databind.ObjectMapper;
import static org.junit.jupiter.api.Assertions.*;

class SaudacaoHttpTest {
    @Test
    void testaContratosSemBancoExterno() throws Exception {
        var boot = new SpringApplication(Application.class);
        SaudacaoJpaRepository fonte = id -> switch (id) {
            case 1 -> Optional.of(new SaudacaoEntity(1, "Bom dia!"));
            case 2 -> throw new DataAccessResourceFailureException("detalhe privado");
            case 3 -> throw new IllegalStateException("detalhe privado");
            default -> Optional.empty();
        };
        boot.addInitializers(ctx -> ctx.getBeanFactory().registerSingleton("fonteTeste", fonte));
        try (var app = boot.run("--server.address=127.0.0.1", "--server.port=0",
                "--spring.profiles.active=test", "--spring.flyway.enabled=false",
                "--spring.autoconfigure.exclude=org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration");
             var client = HttpClient.newHttpClient()) {
            var url = "http://127.0.0.1:" + app.getEnvironment().getRequiredProperty("local.server.port") + "/api/saudacao";
            for (var path : new String[]{"", "/1", "/0", "/-1", "/abc", "/99", "/2", "/3"}) {
                var req = HttpRequest.newBuilder(URI.create(url + path)).timeout(Duration.ofSeconds(8)).build();
                var res = client.send(req, HttpResponse.BodyHandlers.ofString());
                int status = switch (path) {
                    case "", "/1" -> 200;
                    case "/99" -> 404;
                    case "/2" -> 503;
                    case "/3" -> 500;
                    default -> 400;
                };
                assertEquals(status, res.statusCode(), path);
                assertTrue(res.headers().firstValue("Content-Type").orElseThrow().startsWith("application/json"));
                String cid = res.headers().firstValue("X-Correlation-ID").orElseThrow();
                assertFalse(res.body().contains("detalhe privado"));
                if (path.isEmpty()) assertEquals("{\"mensagem\":\"Bom dia!\"}", res.body());
                else if (status == 200) assertEquals("{\"id\":1,\"descricao\":\"Bom dia!\"}", res.body());
                else assertTrue(res.body().contains(cid));
                if (status == 500) {
                    var erro = app.getBean(ObjectMapper.class).readTree(res.body());
                    assertEquals("Erro interno.", erro.path("mensagem").asString(), path);
                }
            }
        }
    }
}
