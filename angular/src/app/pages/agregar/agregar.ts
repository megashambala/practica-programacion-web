import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { AuthService } from '../../services/auth.service';
import { CochesService } from '../../services/coches.service';

@Component({
  selector: 'app-agregar',
  imports: [FormsModule, Navbar, RouterLink],
  templateUrl: './agregar.html',
})
export class Agregar {
  private auth = inject(AuthService);
  private cochesService = inject(CochesService);
  private router = inject(Router);

  nombre = signal('');
  descripcion = signal('');
  precio = signal<number | null>(null);
  km = signal<number | null>(null);
  categoria = signal('Segunda mano');
  imagen = signal('');
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  agregarCoche(): void {
    const coche = {
      name: this.nombre(),
      price: Number(this.precio()),
      km: Number(this.km()),
      category: this.categoria(),
      description: this.descripcion(),
      image: this.imagen(),
      idUser: this.auth.getUsuario()!,
    };

    this.cochesService.crear(coche).subscribe({
      next: () => {
        this.mensaje.set({ texto: 'Coche publicado. Redirigiendo...', tipo: 'success' });
        setTimeout(() => this.router.navigate(['/mis-coches']), 1500);
      },
      error: () => this.mensaje.set({ texto: 'No se pudo publicar el coche', tipo: 'danger' }),
    });
  }
}
