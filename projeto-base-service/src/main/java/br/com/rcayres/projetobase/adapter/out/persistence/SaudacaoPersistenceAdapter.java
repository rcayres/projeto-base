package br.com.rcayres.projetobase.adapter.out.persistence;

import br.com.rcayres.projetobase.adapter.out.persistence.mapper.SaudacaoMapper;
import br.com.rcayres.projetobase.adapter.out.persistence.repository.SaudacaoJpaRepository;
import br.com.rcayres.projetobase.application.port.out.SaudacaoRepositoryPort;
import br.com.rcayres.projetobase.domain.model.Saudacao;
import java.util.Optional;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class SaudacaoPersistenceAdapter implements SaudacaoRepositoryPort {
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
