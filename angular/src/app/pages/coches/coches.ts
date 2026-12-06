import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { Coche, CochesService } from '../../services/coches.service';

@Component({
  selector: 'app-coches',
  imports: [FormsModule, Navbar],
  templateUrl: './coches.html',
})
export class Coches implements OnInit {
  private auth = inject(AuthService);
  private cochesService = inject(CochesService);
  private carritoService = inject(CarritoService);

  usuario = this.auth.getUsuario();
  todos = signal<Coche[]>([]);
  cargado = signal(false);
  error = signal('');
  carrito = signal<Coche[]>(this.carritoService.obtenerCarrito());

  texto = signal('');
  categoria = signal('');
  orden = signal('');

  resultado = computed(() => {
    const texto = this.texto().toLowerCase();
    const categoria = this.categoria().toLowerCase();

    let lista = this.todos().filter((c) => (c.name || '').toLowerCase().includes(texto));

    if (categoria !== '') {
      lista = lista.filter((c) => (c.category || '').toLowerCase() === categoria);
    }

    if (this.orden() === 'asc') {
      lista = [...lista].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (this.orden() === 'desc') {
      lista = [...lista].sort((a, b) => Number(b.price) - Number(a.price));
    }

    return lista;
  });

  ngOnInit(): void {
    this.cochesService.getCoches().subscribe({
      next: (coches) => {
        this.todos.set(coches);
        this.cargado.set(true);
      },
      error: (err) => {
        if (err.status === 401) {
          this.auth.cerrarSesion();
          return;
        }
        this.error.set('No se pudieron cargar los coches');
      },
    });
  }

  enCarrito(id: string): boolean {
    return this.carrito().some((item) => item._id === id);
  }

  anadirAlCarrito(coche: Coche): void {
    this.carritoService.anadir(coche);
    this.carrito.set(this.carritoService.obtenerCarrito());
  }
}
