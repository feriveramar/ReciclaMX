import { Component } from '@angular/core';

// Importamos todos los componentes standalone que usaremos en la plantilla
import { HeaderComponent } from './shared/header/header.component';
import { HeroComponent } from './sections/hero/hero.component';
import { CategoriasComponent } from './sections/categorias/categorias.component';
import { PuntosComponent } from './sections/puntos/puntos.component';
import { ComoFuncionaComponent } from './sections/como-funciona/como-funciona.component';
import { FaqComponent } from './sections/faq/faq.component';
import { FooterComponent } from './shared/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    CategoriasComponent,
    PuntosComponent,
    ComoFuncionaComponent,
    FaqComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styles: [] // sin error de CSS faltante
})
export class AppComponent {
  title = 'recicla-mx';
}
