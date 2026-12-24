package br.com.rcayres.projetobase.repository;

import br.com.rcayres.projetobase.mapper.SaudacaoMapper;
import br.com.rcayres.projetobase.port.SaudacaoRepositoryPortOut;
import br.com.rcayres.projetobase.model.Saudacao;
import java.util.Optional;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class SaudacaoPersistenceAdapter implements SaudacaoRepositoryPortOut {
    private final SaudacaoJpaRepository repository;

    public SaudacaoPersistenceAdapter(SaudacaoJpaRepository repository) {
        this.repository = repository;
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Saudacao> buscarPorId(int id) {
        return repository.findById(id).map(SaudacaoMapper::paraDominio);
    }
}
