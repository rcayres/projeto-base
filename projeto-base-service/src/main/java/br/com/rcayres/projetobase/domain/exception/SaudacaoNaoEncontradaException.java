package br.com.rcayres.projetobase.domain.exception;

public final class SaudacaoNaoEncontradaException extends RuntimeException {
    public SaudacaoNaoEncontradaException() {
        super("Saudação não encontrada.");
    }
}
