import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
})
export class Navbar {
  private auth = inject(AuthService);
  private ruta = inject(ActivatedRoute).snapshot.routeConfig?.path;

  usuario = this.auth.getUsuario() || 'Usuario';
  cochesActivo = this.ruta === 'coches';
  misCochesActivo = ['mis-coches', 'agregar', 'editar'].includes(this.ruta || '');
  estadisticasActivo = this.ruta === 'estadisticas';

  cerrarSesion(): void {
    this.auth.cerrarSesion();
  }
}
