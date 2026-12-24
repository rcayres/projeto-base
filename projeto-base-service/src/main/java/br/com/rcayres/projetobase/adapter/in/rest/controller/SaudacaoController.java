package br.com.rcayres.projetobase.adapter.in.rest.controller;

import br.com.rcayres.projetobase.adapter.in.rest.dto.SaudacaoResponse;
import br.com.rcayres.projetobase.application.port.in.ConsultarSaudacaoUseCase;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/saudacao")
class SaudacaoController {
    private final ConsultarSaudacaoUseCase consulta;

    SaudacaoController(ConsultarSaudacaoUseCase consulta) {
        this.consulta = consulta;
    }

    @GetMapping("/{id}")
    SaudacaoResponse consultar(@PathVariable("id") int id) {
        var saudacao = consulta.consultar(id);
        return new SaudacaoResponse(saudacao.id(), saudacao.descricao());
    }

    record Legado(String mensagem) {}

    @GetMapping
    Legado consultarLegado() {
        return new Legado(consulta.consultar(1).descricao());
    }
}
