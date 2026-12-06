import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { AuthService } from '../../services/auth.service';
import { Coche, CochesService } from '../../services/coches.service';

@Component({
  selector: 'app-editar',
  imports: [FormsModule, Navbar, RouterLink],
  templateUrl: './editar.html',
})
export class Editar implements OnInit {
  private auth = inject(AuthService);
  private cochesService = inject(CochesService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private id = this.route.snapshot.queryParamMap.get('id') || '';
  private cocheEditando: Coche | null = null;

  nombre = signal('');
  descripcion = signal('');
  precio = signal<number | null>(null);
  km = signal<number | null>(null);
  categoria = signal('Segunda mano');
  imagen = signal('');
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  ngOnInit(): void {
    this.cochesService.getCoche(this.id).subscribe({
      next: (coche) => {
        if (coche.idUser !== this.auth.getUsuario()) {
          this.router.navigate(['/mis-coches']);
          return;
        }
        this.cocheEditando = coche;
        this.nombre.set(coche.name);
        this.descripcion.set(coche.description);
        this.precio.set(coche.price);
        this.km.set(coche.km);
        this.categoria.set(coche.category);
        this.imagen.set(coche.image);
      },
      error: () => this.mensaje.set({ texto: 'No se encontró el coche', tipo: 'danger' }),
    });
  }

  guardarCambios(): void {
    if (!this.cocheEditando) return;

    const coche = {
      name: this.nombre(),
      price: Number(this.precio()),
      km: Number(this.km()),
      category: this.categoria(),
      description: this.descripcion(),
      image: this.imagen(),
      idUser: this.cocheEditando.idUser,
    };

    this.cochesService.actualizar(this.id, coche).subscribe({
      next: () => {
        this.mensaje.set({ texto: 'Cambios guardados. Redirigiendo...', tipo: 'success' });
        setTimeout(() => this.router.navigate(['/mis-coches']), 1500);
      },
      error: () => this.mensaje.set({ texto: 'No se pudieron guardar los cambios', tipo: 'danger' }),
    });
  }
}
