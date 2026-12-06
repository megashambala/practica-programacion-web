import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API, AuthService } from './auth.service';

export interface Coche {
  _id: string;
  name: string;
  description: string;
  price: number;
  km: number;
  category: string;
  image: string;
  state: string;
  idUser: string;
}

export interface DatosCoche {
  name: string;
  price: number;
  km: number;
  category: string;
  description: string;
  image: string;
  idUser: string;
}

export interface Ubicacion {
  username: string;
  latitude: number;
  longitude: number;
}

@Injectable({ providedIn: 'root' })
export class CochesService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  private headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` });
  }

  getCoches(): Observable<Coche[]> {
    return this.http.get<Coche[]>(`${API}/cars`, { headers: this.headers() });
  }

  getCoche(id: string): Observable<Coche> {
    return this.http.get<Coche>(`${API}/cars/${id}`, { headers: this.headers() });
  }

  crear(coche: DatosCoche): Observable<unknown> {
    return this.http.post(`${API}/cars`, coche, { headers: this.headers() });
  }

  actualizar(id: string, coche: DatosCoche): Observable<unknown> {
    return this.http.put(`${API}/cars/${id}`, coche, { headers: this.headers() });
  }

  eliminar(id: string): Observable<unknown> {
    return this.http.delete(`${API}/cars/${id}`, { headers: this.headers() });
  }

  comprar(id: string): Observable<unknown> {
    return this.http.post(`${API}/cars/buy/${id}`, null, { headers: this.headers() });
  }

  getUbicaciones(): Observable<Ubicacion[]> {
    return this.http.get<Ubicacion[]>(`${API}/users/locations`, { headers: this.headers() });
  }
}
