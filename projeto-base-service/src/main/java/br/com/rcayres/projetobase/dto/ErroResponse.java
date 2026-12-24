package br.com.rcayres.projetobase.dto;

public record ErroResponse(int status, String codigo, String mensagem, String path, Object correlationId) {}
