import { Injectable } from '@angular/core';
import { Coche } from './coches.service';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  obtenerCarrito(): Coche[] {
    return JSON.parse(localStorage.getItem('carrito')!) || [];
  }

  anadir(coche: Coche): void {
    const carrito = this.obtenerCarrito();
    carrito.push(coche);
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }

  quitar(id: string): void {
    const carrito = this.obtenerCarrito().filter((c) => c._id !== id);
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }

  limpiar(): void {
    localStorage.removeItem('carrito');
  }
}
