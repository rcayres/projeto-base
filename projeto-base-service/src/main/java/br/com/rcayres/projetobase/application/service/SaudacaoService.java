package br.com.rcayres.projetobase.application.service;

import br.com.rcayres.projetobase.application.port.in.ConsultarSaudacaoUseCase;
import br.com.rcayres.projetobase.application.port.out.SaudacaoRepositoryPort;
import br.com.rcayres.projetobase.domain.exception.SaudacaoNaoEncontradaException;
import br.com.rcayres.projetobase.domain.model.Saudacao;

public final class SaudacaoService implements ConsultarSaudacaoUseCase {
    private final SaudacaoRepositoryPort repositorio;

    public SaudacaoService(SaudacaoRepositoryPort repositorio) {
        this.repositorio = repositorio;
    }

    @Override
    public Saudacao consultar(int id) {
        if (id <= 0) throw new IllegalArgumentException("ID deve ser positivo");
        return repositorio.buscarPorId(id).orElseThrow(SaudacaoNaoEncontradaException::new);
    }
}
