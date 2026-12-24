package br.com.rcayres.projetobase.adapter.in.rest.exception;

import br.com.rcayres.projetobase.domain.exception.SaudacaoNaoEncontradaException;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.transaction.CannotCreateTransactionException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice
public class GlobalExceptionHandler {
    record Erro(int status, String codigo, String mensagem, String path, Object correlationId) {}

    private ResponseEntity<Erro> erro(int status, String codigo, String mensagem, HttpServletRequest req) {
        return ResponseEntity.status(status).body(new Erro(status, codigo, mensagem,
                req.getRequestURI(), req.getAttribute("correlationId")));
    }

    @ExceptionHandler({IllegalArgumentException.class, MethodArgumentTypeMismatchException.class})
    ResponseEntity<Erro> invalido(HttpServletRequest req) {
        return erro(400, "ID_INVALIDO", "Informe um identificador positivo.", req);
    }

    @ExceptionHandler(SaudacaoNaoEncontradaException.class)
    ResponseEntity<Erro> ausente(HttpServletRequest req) {
        return erro(404, "SAUDACAO_NAO_ENCONTRADA", "Saudação não encontrada.", req);
    }

    @ExceptionHandler({CannotCreateTransactionException.class, DataAccessResourceFailureException.class})
    ResponseEntity<Erro> indisponivel(HttpServletRequest req) {
        return erro(503, "SERVICO_INDISPONIVEL", "Serviço indisponível.", req);
    }

    @ExceptionHandler(Exception.class)
    ResponseEntity<Erro> inesperado(HttpServletRequest req) {
        return erro(500, "ERRO_INTERNO", "Erro interno.", req);
    }
}
