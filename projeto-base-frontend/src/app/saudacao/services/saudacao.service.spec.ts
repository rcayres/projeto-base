import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {provideHttpClient} from '@angular/common/http';
import {TestBed} from '@angular/core/testing';
import {firstValueFrom} from 'rxjs';
import {expect, it} from 'vitest';
import {SaudacaoService} from './saudacao.service';

it('consulta o ID informado e preserva a descrição do contrato', async () => {
  TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()]});
  const http = TestBed.inject(HttpTestingController);
  const retorno = firstValueFrom(TestBed.inject(SaudacaoService).consultarPorId(42));
  const chamada = http.expectOne({method: 'GET', url: '/api/saudacao/42'});
  expect(chamada.request.timeout).toBe(8000);
  const dados = {id: 42, descricao: 'Mensagem de teste'};
  chamada.flush(dados);
  expect(await retorno).toEqual(dados);
  http.verify();
});
