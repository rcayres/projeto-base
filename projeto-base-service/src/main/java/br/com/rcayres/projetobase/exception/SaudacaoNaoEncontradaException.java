package br.com.rcayres.projetobase.exception;

public final class SaudacaoNaoEncontradaException extends RuntimeException {
    public SaudacaoNaoEncontradaException() {
        super("Saudação não encontrada.");
    }
}
