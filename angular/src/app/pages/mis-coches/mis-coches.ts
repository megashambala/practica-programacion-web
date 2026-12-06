import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { AuthService } from '../../services/auth.service';
import { Coche, CochesService } from '../../services/coches.service';

@Component({
  selector: 'app-mis-coches',
  imports: [Navbar, RouterLink],
  templateUrl: './mis-coches.html',
})
export class MisCoches implements OnInit {
  private auth = inject(AuthService);
  private cochesService = inject(CochesService);

  mios = signal<Coche[]>([]);
  cargado = signal(false);
  error = signal('');
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  ngOnInit(): void {
    this.cargarMisCoches();
  }

  cargarMisCoches(): void {
    const usuario = this.auth.getUsuario();

    this.cochesService.getCoches().subscribe({
      next: (coches) => {
        this.mios.set(coches.filter((c) => c.idUser === usuario));
        this.cargado.set(true);
      },
      error: (err) => {
        if (err.status === 401) {
          this.auth.cerrarSesion();
          return;
        }
        this.error.set('No se pudieron cargar tus coches');
      },
    });
  }

  eliminarCoche(id: string): void {
    if (!confirm('¿Seguro que quieres eliminar este coche?')) return;

    this.cochesService.eliminar(id).subscribe({
      next: () => {
        this.mensaje.set({ texto: 'Coche eliminado', tipo: 'success' });
        this.cargarMisCoches();
      },
      error: () => this.mensaje.set({ texto: 'No se pudo eliminar el coche', tipo: 'danger' }),
    });
  }
}
