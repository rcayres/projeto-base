import {HttpClient} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {SaudacaoResponse} from '../models/saudacao.model';

@Injectable({providedIn: 'root'})
export class SaudacaoService {
  private readonly http = inject(HttpClient);

  consultarPorId(id: number): Observable<SaudacaoResponse> {
    return this.http.get<SaudacaoResponse>(`/api/saudacao/${id}`, {timeout: 8000});
  }
}
