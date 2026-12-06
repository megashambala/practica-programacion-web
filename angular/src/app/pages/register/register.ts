import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);

  nombre = '';
  email = '';
  latitud: number | null = null;
  longitud: number | null = null;
  password = '';
  confirmacion = '';
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  mostrarMensaje(texto: string, tipo: string): void {
    this.mensaje.set({ texto, tipo });
  }

  registrar(): void {
    if (this.nombre === '' || this.email === '' || this.latitud === null || this.longitud === null ||
        this.password === '' || this.confirmacion === '') {
      this.mostrarMensaje('Rellena todos los campos', 'warning');
      return;
    }

    if (this.password !== this.confirmacion) {
      this.mostrarMensaje('Las contraseñas no coinciden', 'warning');
      return;
    }

    this.auth.registrar({
      username: this.nombre,
      email: this.email,
      password: this.password,
      latitude: Number(this.latitud),
      longitude: Number(this.longitud),
    }).subscribe({
      next: () => {
        this.mostrarMensaje('Cuenta creada. Redirigiendo al login...', 'success');
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        const texto = err.status === 409 ? 'Ese usuario o email ya existe' : 'No se pudo registrar';
        this.mostrarMensaje(texto, 'danger');
      },
    });
  }
}
