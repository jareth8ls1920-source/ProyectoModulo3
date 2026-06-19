import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Book, BooksResponse } from '../models/book.model';
import { getApiBaseUrl } from '../config/app-settings';

// Service responsable de TODAS las solicitudes HTTP al webservice Express.
// Los componentes graficos no hacen HTTP directamente: delegan en este service.
@Injectable({ providedIn: 'root' })
export class BooksService {
  constructor(private http: HttpClient) {}

  // GET al API usando filtrado por querystring (?q=...).
  search(query: string): Observable<Book[]> {
    let params = new HttpParams();
    const term = (query || '').trim();
    if (term) {
      params = params.set('q', term);
    }

    return this.http
      .get<BooksResponse>(`${getApiBaseUrl()}/api/books`, { params })
      .pipe(map((response) => response.results));
  }
}
