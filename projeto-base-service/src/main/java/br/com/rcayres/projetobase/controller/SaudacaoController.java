package br.com.rcayres.projetobase.controller;

import br.com.rcayres.projetobase.dto.SaudacaoLegadoResponse;
import br.com.rcayres.projetobase.dto.SaudacaoResponse;
import br.com.rcayres.projetobase.port.ConsultarSaudacaoPortIn;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/saudacao")
class SaudacaoController {
    private final ConsultarSaudacaoPortIn consulta;

    SaudacaoController(ConsultarSaudacaoPortIn consulta) {
        this.consulta = consulta;
    }

    @GetMapping("/{id}")
    SaudacaoResponse consultar(@PathVariable("id") int id) {
        var saudacao = consulta.consultar(id);
        return new SaudacaoResponse(saudacao.id(), saudacao.descricao());
    }

    @GetMapping
    SaudacaoLegadoResponse consultarLegado() {
        return new SaudacaoLegadoResponse(consulta.consultar(1).descricao());
    }
}
