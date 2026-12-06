import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  login(): void {
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/coches']),
      error: (err) => {
        const texto = err.status !== undefined ? 'Email o contraseña incorrectos' : err.message;
        this.mensaje.set({ texto, tipo: 'danger' });
      },
    });
  }
}
