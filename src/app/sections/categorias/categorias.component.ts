import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 Importa CommonModule para *ngFor y *ngIf

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule], // 👈 Añade CommonModule aquí
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.scss']
})
export class CategoriasComponent {
  categorias = [
    { icon: 'description', nombre: 'Papel y cartón', desc: 'Revistas, cajas limpias, hojas.' },
    { icon: 'recycling', nombre: 'Plásticos', desc: 'PET, HDPE, tapas, envases limpios.' },
    { icon: 'light', nombre: 'Vidrio', desc: 'Botellas y frascos sin tapa.' },
    { icon: 'bolt', nombre: 'Electrónicos', desc: 'Cables, pequeños aparatos.' },
    { icon: 'battery_charging_full', nombre: 'Pilas', desc: 'Baterías pequeñas en contenedores.' },
    { icon: 'restaurant', nombre: 'Metales', desc: 'Latas de aluminio y acero.' },
    { icon: 'yard', nombre: 'Orgánico', desc: 'Restos vegetales y compost.' },
    { icon: 'science', nombre: 'Tetra Pak', desc: 'Enjuagados y secos.' },
  ];
}
