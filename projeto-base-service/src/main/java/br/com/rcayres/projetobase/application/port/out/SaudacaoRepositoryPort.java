package br.com.rcayres.projetobase.application.port.out;

import br.com.rcayres.projetobase.domain.model.Saudacao;
import java.util.Optional;

public interface SaudacaoRepositoryPort {
    Optional<Saudacao> buscarPorId(int id);
}
