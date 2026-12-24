package br.com.rcayres.projetobase.domain.model;

public record Saudacao(int id, String descricao) {
    public Saudacao {
        if (id <= 0 || descricao == null || descricao.isBlank()) {
            throw new IllegalArgumentException("Saudação inválida");
        }
    }
}
