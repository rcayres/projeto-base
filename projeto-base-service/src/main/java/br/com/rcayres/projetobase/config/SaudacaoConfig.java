package br.com.rcayres.projetobase.config;

import br.com.rcayres.projetobase.application.port.in.ConsultarSaudacaoUseCase;
import br.com.rcayres.projetobase.application.port.out.SaudacaoRepositoryPort;
import br.com.rcayres.projetobase.application.service.SaudacaoService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration(proxyBeanMethods = false)
class SaudacaoConfig {
    @Bean
    ConsultarSaudacaoUseCase consultarSaudacao(SaudacaoRepositoryPort repositorio) {
        return new SaudacaoService(repositorio);
    }
}
