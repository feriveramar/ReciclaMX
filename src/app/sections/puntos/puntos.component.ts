import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 Necesario para directivas como *ngFor y *ngIf

type Punto = {
  nombre: string;
  direccion: string;
  horario: string;
  categorias: string[];
  destacado?: boolean;
};

@Component({
  selector: 'app-puntos',
  standalone: true,
  imports: [CommonModule], // 👈 Agregar aquí
  templateUrl: './puntos.component.html',
  styleUrls: ['./puntos.component.scss']
})
export class PuntosComponent {
  filtros = ['Todos', 'Papel', 'Plástico', 'Vidrio', 'Electrónicos', 'Pil as', 'Metales', 'Orgánico', 'Tetra Pak'];
  filtroActivo = 'Todos';

  puntos: Punto[] = [
    {
      nombre: 'Centro de Acopio Alameda',
      direccion: 'Av. Principal 123, Centro, Orizaba, Ver.',
      horario: 'Lun–Sáb 9:00–18:00',
      categorias: ['Papel', 'Plástico', 'Vidrio', 'Metales'],
      destacado: true
    },
    {
      nombre: 'Recicla Verde Plaza',
      direccion: 'Blvd. Sur 450, Orizaba, Ver.',
      horario: 'Lun–Dom 10:00–19:00',
      categorias: ['Plástico', 'Pil as', 'Electrónicos']
    },
    {
      nombre: 'Eco Punto Universidad',
      direccion: 'Calle Universidad 77, Orizaba, Ver.',
      horario: 'Lun–Vie 8:00–16:00',
      categorias: ['Papel', 'Tetra Pak', 'Vidrio', 'Orgánico']
    },
    {
      nombre: 'Parque Recicla Norte',
      direccion: 'Calzada Norte s/n, Orizaba, Ver.',
      horario: 'Sáb 9:00–14:00',
      categorias: ['Metales', 'Vidrio', 'Plástico']
    }
  ];

  get puntosFiltrados(): Punto[] {
    if (this.filtroActivo === 'Todos') return this.puntos;
    return this.puntos.filter(p => p.categorias.includes(this.filtroActivo));
  }

  setFiltro(f: string) { this.filtroActivo = f; }
}
