package br.com.rcayres.projetobase.config;

import br.com.rcayres.projetobase.port.ConsultarSaudacaoPortIn;
import br.com.rcayres.projetobase.port.SaudacaoRepositoryPortOut;
import br.com.rcayres.projetobase.service.SaudacaoService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration(proxyBeanMethods = false)
class SaudacaoConfig {
    @Bean
    ConsultarSaudacaoPortIn consultarSaudacao(SaudacaoRepositoryPortOut repositorio) {
        return new SaudacaoService(repositorio);
    }
}
