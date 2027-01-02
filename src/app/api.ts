import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Api {
  private http = inject(HttpClient);


  customFetch<T>(path: string, options: { method?: string; headers?: Record<string, string>; body?: unknown } = {}) {
    const { method = 'GET', headers, body } = options;
    return this.http.request<T>(method, `http://localhost:8000${path}`, { headers, body });
  }
}