package br.com.rcayres.projetobase.mapper;

import br.com.rcayres.projetobase.entity.SaudacaoEntity;
import br.com.rcayres.projetobase.model.Saudacao;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class SaudacaoMapperTest {
    @Test
    void preservaChaveAcentosEEspacos() {
        assertEquals(new Saudacao(7, " Olá! "), SaudacaoMapper.paraDominio(new SaudacaoEntity(7, " Olá! ")));
    }
}
