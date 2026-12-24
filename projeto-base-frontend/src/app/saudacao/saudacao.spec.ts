import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting, HttpTestingController} from '@angular/common/http/testing';
import {it, expect} from 'vitest';
import {Saudacao} from './saudacao';

it('permite repetir a consulta após falha', () => {
  TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()]});
  const tela = TestBed.createComponent(Saudacao);
  const http = TestBed.inject(HttpTestingController);
  http.expectOne('/api/saudacao/1').flush('', {status: 503, statusText: 'Unavailable'});
  tela.detectChanges();
  expect(tela.nativeElement.textContent).toContain('Serviço indisponível');
  tela.nativeElement.querySelector('button').click();
  http.expectOne('/api/saudacao/1').flush({id: 1, descricao: 'Olá, mundo!'});
  tela.detectChanges();
  expect(tela.nativeElement.textContent).toContain('Olá, mundo!');
  expect(tela.nativeElement.querySelector('button')).toBeNull();
  http.verify();
});

it('anuncia carregamento e exibe a saudação recebida na primeira consulta', () => {
  TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()]});
  const tela = TestBed.createComponent(Saudacao);
  const http = TestBed.inject(HttpTestingController);
  tela.detectChanges();
  const titulo = tela.nativeElement.querySelector('h1[aria-live="polite"]');
  expect(titulo.textContent).toContain('Consultando');
  const chamada = http.expectOne({method: 'GET', url: '/api/saudacao/1'});
  expect(chamada.request.timeout).toBe(8000);
  chamada.flush({id: 1, descricao: 'Bom dia!'});
  tela.detectChanges();
  expect(titulo.textContent).toBe('Bom dia!');
  expect(tela.nativeElement.querySelector('button')).toBeNull();
  http.verify();
});

it('permite nova consulta após timeout sem expor detalhes internos', () => {
  TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()]});
  const tela = TestBed.createComponent(Saudacao);
  const http = TestBed.inject(HttpTestingController);
  http.expectOne('/api/saudacao/1').error(new ProgressEvent('timeout'));
  tela.detectChanges();
  expect(tela.nativeElement.querySelector('h1').textContent).toContain('Serviço indisponível');
  expect(tela.nativeElement.querySelector('button').textContent).toContain('Tentar novamente');
  http.verify();
});

it('diferencia ID não encontrado de indisponibilidade sem mostrar detalhes técnicos', () => {
  TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()]});
  const tela = TestBed.createComponent(Saudacao);
  const http = TestBed.inject(HttpTestingController);
  http.expectOne('/api/saudacao/1').flush('detalhe técnico', {status: 404, statusText: 'Not Found'});
  tela.detectChanges();
  expect(tela.nativeElement.querySelector('h1').textContent).toBe('Saudação não encontrada');
  expect(tela.nativeElement.textContent).not.toContain('detalhe técnico');
  http.verify();
});

it('recusa uma descrição em branco', () => {
  TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()]});
  const tela = TestBed.createComponent(Saudacao);
  const http = TestBed.inject(HttpTestingController);
  http.expectOne('/api/saudacao/1').flush({id: 1, descricao: '   '});
  tela.detectChanges();
  expect(tela.nativeElement.querySelector('h1').textContent).toBe('Saudação inválida');
  http.verify();
});
