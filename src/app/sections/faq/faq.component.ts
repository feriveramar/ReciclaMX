import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 Necesario para *ngFor y *ngIf

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule], // 👈 Se añade aquí
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  faqs = [
    { q: '¿Debo enjuagar los envases?', a: 'Sí, vacíos y enjuagados. Esto evita malos olores y mejora el proceso.' },
    { q: '¿Qué no se recicla?', a: 'Papeles sanitarios, servilletas sucias y plásticos contaminados con comida.' },
    { q: '¿Cobran por recibir materiales?', a: 'Generalmente no, pero algunos centros compran metales o PET por kilo.' },
    { q: '¿Aceptan vidrio roto?', a: 'Depende del centro. Si está muy fragmentado, colócalo en un envase seguro.' },
  ];
}
