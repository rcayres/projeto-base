package br.com.rcayres.projetobase.exception;

import br.com.rcayres.projetobase.dto.ErroResponse;
import br.com.rcayres.projetobase.exception.SaudacaoNaoEncontradaException;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.transaction.CannotCreateTransactionException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice
public class GlobalExceptionHandler {
    private ResponseEntity<ErroResponse> erro(int status, String codigo, String mensagem, HttpServletRequest req) {
        return ResponseEntity.status(status).body(new ErroResponse(status, codigo, mensagem,
                req.getRequestURI(), req.getAttribute("correlationId")));
    }

    @ExceptionHandler({IllegalArgumentException.class, MethodArgumentTypeMismatchException.class})
    ResponseEntity<ErroResponse> invalido(HttpServletRequest req) {
        return erro(400, "ID_INVALIDO", "Informe um identificador positivo.", req);
    }

    @ExceptionHandler(SaudacaoNaoEncontradaException.class)
    ResponseEntity<ErroResponse> ausente(HttpServletRequest req) {
        return erro(404, "SAUDACAO_NAO_ENCONTRADA", "Saudação não encontrada.", req);
    }

    @ExceptionHandler({CannotCreateTransactionException.class, DataAccessResourceFailureException.class})
    ResponseEntity<ErroResponse> indisponivel(HttpServletRequest req) {
        return erro(503, "SERVICO_INDISPONIVEL", "Serviço indisponível.", req);
    }

    @ExceptionHandler(Exception.class)
    ResponseEntity<ErroResponse> inesperado(HttpServletRequest req) {
        return erro(500, "ERRO_INTERNO", "Erro interno.", req);
    }
}
