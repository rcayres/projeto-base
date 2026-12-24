package br.com.rcayres.projetobase.adapter.out.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tb_saudacao")
public class SaudacaoEntity {
    @Id
    private Integer id;

    @Column(name = "ds_saudacao", nullable = false, length = 100)
    private String descricao;

    protected SaudacaoEntity() {}

    public SaudacaoEntity(Integer id, String descricao) {
        this.id = id;
        this.descricao = descricao;
    }

    public Integer getId() { return id; }
    public String getDescricao() { return descricao; }
}
