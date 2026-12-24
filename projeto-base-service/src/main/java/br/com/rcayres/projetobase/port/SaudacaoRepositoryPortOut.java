package br.com.rcayres.projetobase.port;

import br.com.rcayres.projetobase.model.Saudacao;
import java.util.Optional;

public interface SaudacaoRepositoryPortOut {
    Optional<Saudacao> buscarPorId(int id);
}
