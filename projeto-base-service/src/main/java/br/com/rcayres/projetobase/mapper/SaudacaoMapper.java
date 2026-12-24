package br.com.rcayres.projetobase.mapper;

import br.com.rcayres.projetobase.entity.SaudacaoEntity;
import br.com.rcayres.projetobase.model.Saudacao;

public final class SaudacaoMapper {
    private SaudacaoMapper() {}

    public static Saudacao paraDominio(SaudacaoEntity registro) {
        return new Saudacao(registro.getId(), registro.getDescricao());
    }
}
