import {Component, inject, signal} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {SaudacaoService} from './services/saudacao.service';

@Component({
  selector: 'app-root',
  templateUrl: './saudacao.html',
  styleUrl: './saudacao.scss'
})
export class Saudacao {
  private readonly servico = inject(SaudacaoService);
  private readonly id = 1;
  readonly mensagem = signal('');
  readonly falha = signal(false);

  constructor() { this.consultar(); }

  consultar() {
    this.falha.set(false);
    this.mensagem.set('Consultando…');
    this.servico.consultarPorId(this.id).subscribe({
      next: resposta => {
        if (resposta?.id !== this.id || typeof resposta.descricao !== 'string' || !resposta.descricao.trim()) {
          this.informarFalha('Saudação inválida');
          return;
        }
        this.mensagem.set(resposta.descricao);
      },
      error: (erro: HttpErrorResponse) => {
        this.informarFalha(erro.status === 404 ? 'Saudação não encontrada' : 'Serviço indisponível');
      }
    });
  }

  private informarFalha(texto: string) {
    this.mensagem.set(texto);
    this.falha.set(true);
  }
}
