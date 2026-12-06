import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';

export const API = 'https://practicaprogramacionweb.duckdns.org';

export interface NuevoUsuario {
  username: string;
  email: string;
  password: string;
  latitude: number;
  longitude: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  registrar(usuario: NuevoUsuario): Observable<unknown> {
    return this.http.post(`${API}/users/register`, usuario);
  }

  login(email: string, password: string): Observable<void> {
    return this.http.post<any>(`${API}/auth/login`, { email, password }).pipe(
      map((datos) => {
        const token = datos.access_token || datos.token;
        if (!token) throw new Error('La API no devolvió el token');
        localStorage.setItem('token', token);
        localStorage.setItem('usuario', datos.user);
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUsuario(): string | null {
    return localStorage.getItem('usuario');
  }

  cerrarSesion(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
