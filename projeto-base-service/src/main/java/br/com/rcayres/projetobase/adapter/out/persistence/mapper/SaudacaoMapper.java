package br.com.rcayres.projetobase.adapter.out.persistence.mapper;

import br.com.rcayres.projetobase.adapter.out.persistence.entity.SaudacaoEntity;
import br.com.rcayres.projetobase.domain.model.Saudacao;

public final class SaudacaoMapper {
    private SaudacaoMapper() {}

    public static Saudacao paraDominio(SaudacaoEntity registro) {
        return new Saudacao(registro.getId(), registro.getDescricao());
    }
}
