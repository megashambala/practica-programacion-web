import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal, viewChild } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { CochesService, Ubicacion } from '../../services/coches.service';

@Component({
  selector: 'app-estadisticas',
  imports: [Navbar],
  templateUrl: './estadisticas.html',
})
export class Estadisticas implements AfterViewInit, OnDestroy {
  private cochesService = inject(CochesService);

  private grafico = viewChild.required<ElementRef<HTMLCanvasElement>>('grafico');
  private mapaDiv = viewChild.required<ElementRef<HTMLDivElement>>('mapa');
  private chart: any;
  private mapa: any;

  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  ngAfterViewInit(): void {
    this.cargarEstadisticas();
    this.cargarMapa();
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
    this.mapa?.setTarget(undefined);
  }

  cargarEstadisticas(): void {
    this.cochesService.getCoches().subscribe({
      next: (coches) => {
        const vendidos = coches.filter((c) => c.state === 'Comprado').length;
        const noVendidos = coches.length - vendidos;
        this.dibujarGrafico(vendidos, noVendidos);
      },
      error: () => this.mensaje.set({ texto: 'No se pudieron cargar los coches', tipo: 'danger' }),
    });
  }

  dibujarGrafico(vendidos: number, noVendidos: number): void {
    this.chart = new Chart(this.grafico().nativeElement, {
      type: 'pie',
      data: {
        labels: ['Vendidos', 'No vendidos'],
        datasets: [{
          data: [vendidos, noVendidos],
          backgroundColor: ['#6c757d', '#f8b018'],
        }],
      },
      options: {
        plugins: {
          title: { display: true, text: 'Coches vendidos y no vendidos' },
        },
      },
    });
  }

  cargarMapa(): void {
    this.cochesService.getUbicaciones().subscribe({
      next: (usuarios) => this.dibujarMapa(usuarios),
      error: () => this.mensaje.set({ texto: 'No se pudieron cargar las ubicaciones', tipo: 'danger' }),
    });
  }

  dibujarMapa(usuarios: Ubicacion[]): void {
    const validos = usuarios.filter((u) =>
      Math.abs(u.latitude) <= 90 && Math.abs(u.longitude) <= 180
    );

    const marcadores = validos.map((u) => new ol.Feature({
      geometry: new ol.geom.Point(ol.proj.fromLonLat([u.longitude, u.latitude])),
      name: u.username,
    }));

    this.mapa = new ol.Map({
      target: this.mapaDiv().nativeElement,
      layers: [
        new ol.layer.Tile({ source: new ol.source.OSM() }),
        new ol.layer.Vector({
          source: new ol.source.Vector({ features: marcadores }),
          style: new ol.style.Style({
            image: new ol.style.Circle({
              radius: 7,
              fill: new ol.style.Fill({ color: '#f8b018' }),
              stroke: new ol.style.Stroke({ color: '#1a2b3b', width: 2 }),
            }),
          }),
        }),
      ],
      view: new ol.View({
        center: ol.proj.fromLonLat([0, 30]),
        zoom: 2,
      }),
    });
  }
}
