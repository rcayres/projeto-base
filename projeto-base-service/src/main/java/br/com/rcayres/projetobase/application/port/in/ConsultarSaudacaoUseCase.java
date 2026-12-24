package br.com.rcayres.projetobase.application.port.in;

import br.com.rcayres.projetobase.domain.model.Saudacao;

public interface ConsultarSaudacaoUseCase {
    Saudacao consultar(int id);
}
