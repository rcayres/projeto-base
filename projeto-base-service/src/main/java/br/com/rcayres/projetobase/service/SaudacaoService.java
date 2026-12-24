package br.com.rcayres.projetobase.service;

import br.com.rcayres.projetobase.port.ConsultarSaudacaoPortIn;
import br.com.rcayres.projetobase.port.SaudacaoRepositoryPortOut;
import br.com.rcayres.projetobase.exception.SaudacaoNaoEncontradaException;
import br.com.rcayres.projetobase.model.Saudacao;

public final class SaudacaoService implements ConsultarSaudacaoPortIn {
    private final SaudacaoRepositoryPortOut repositorio;

    public SaudacaoService(SaudacaoRepositoryPortOut repositorio) {
        this.repositorio = repositorio;
    }

    @Override
    public Saudacao consultar(int id) {
        if (id <= 0) throw new IllegalArgumentException("ID deve ser positivo");
        return repositorio.buscarPorId(id).orElseThrow(SaudacaoNaoEncontradaException::new);
    }
}
