package br.com.rcayres.projetobase.application.service;

import br.com.rcayres.projetobase.domain.exception.SaudacaoNaoEncontradaException;
import br.com.rcayres.projetobase.domain.model.Saudacao;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SaudacaoServiceTest {
    @Test
    void consultaChaveInformada() {
        var caso = new SaudacaoService(id -> Optional.of(new Saudacao(id, "Bom dia!")));
        assertEquals(new Saudacao(42, "Bom dia!"), caso.consultar(42));
    }

    @Test
    void rejeitaDescricaoVazia() {
        assertThrows(IllegalArgumentException.class, () -> new Saudacao(1, "  "));
    }

    @Test
    void naoConsultaChavesInvalidas() {
        var caso = new SaudacaoService(id -> fail("Não consultar"));
        for (int id : new int[]{0, -1}) {
            assertThrows(IllegalArgumentException.class, () -> caso.consultar(id));
        }
    }

    @Test
    void reportaAusencia() {
        var caso = new SaudacaoService(id -> Optional.empty());
        assertThrows(SaudacaoNaoEncontradaException.class, () -> caso.consultar(99));
    }
}
