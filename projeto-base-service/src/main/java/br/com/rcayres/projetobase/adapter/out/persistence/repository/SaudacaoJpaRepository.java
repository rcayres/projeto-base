package br.com.rcayres.projetobase.adapter.out.persistence.repository;

import br.com.rcayres.projetobase.adapter.out.persistence.entity.SaudacaoEntity;
import java.util.Optional;
import org.springframework.data.repository.Repository;

// Exponha somente a operação necessária para consulta por chave primária.
public interface SaudacaoJpaRepository extends Repository<SaudacaoEntity, Integer> {
    Optional<SaudacaoEntity> findById(Integer id);
}
