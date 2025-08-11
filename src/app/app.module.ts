import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

// Si no tienes rutas, omite esto
// import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { HeroComponent } from './sections/hero/hero.component';
import { CategoriasComponent } from './sections/categorias/categorias.component';
import { PuntosComponent } from './sections/puntos/puntos.component';
import { ComoFuncionaComponent } from './sections/como-funciona/como-funciona.component';
import { FaqComponent } from './sections/faq/faq.component';
import { FooterComponent } from './shared/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HeroComponent,
    CategoriasComponent,
    PuntosComponent,
    ComoFuncionaComponent,
    FaqComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    // AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
