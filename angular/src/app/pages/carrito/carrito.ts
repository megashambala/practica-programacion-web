import { Component, computed, inject, signal } from '@angular/core';
import { forkJoin, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Navbar } from '../../components/navbar/navbar';
import { CarritoService } from '../../services/carrito.service';
import { Coche, CochesService } from '../../services/coches.service';

@Component({
  selector: 'app-carrito',
  imports: [Navbar],
  templateUrl: './carrito.html',
})
export class Carrito {
  private carritoService = inject(CarritoService);
  private cochesService = inject(CochesService);

  carrito = signal<Coche[]>(this.carritoService.obtenerCarrito());
  total = computed(() => this.carrito().reduce((suma, c) => suma + Number(c.price), 0));
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  cargarCarrito(): void {
    this.carrito.set(this.carritoService.obtenerCarrito());
  }

  quitarDelCarrito(id: string): void {
    this.carritoService.quitar(id);
    this.cargarCarrito();
  }

  limpiarCarrito(): void {
    this.carritoService.limpiar();
    this.cargarCarrito();
  }

  comprarCarrito(): void {
    const carrito = this.carritoService.obtenerCarrito();

    if (carrito.length === 0) {
      this.mensaje.set({ texto: 'El carrito está vacío', tipo: 'warning' });
      return;
    }

    const peticiones = carrito.map((c) =>
      this.cochesService.comprar(c._id).pipe(
        map(() => true),
        catchError((err) => (err.status === 0 ? throwError(() => err) : of(false)))
      )
    );

    forkJoin(peticiones).subscribe({
      next: (respuestas) => {
        const fallidas = respuestas.filter((ok) => !ok).length;

        this.carritoService.limpiar();
        this.cargarCarrito();

        if (fallidas === 0) {
          this.mensaje.set({ texto: 'Compra realizada correctamente', tipo: 'success' });
        } else {
          this.mensaje.set({
            texto: `${fallidas} coche(s) no se pudieron comprar, puede que ya estén vendidos`,
            tipo: 'warning',
          });
        }
      },
      error: () => this.mensaje.set({ texto: 'Error de conexión al comprar', tipo: 'danger' }),
    });
  }
}
