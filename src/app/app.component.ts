import { Component } from '@angular/core';

// 1. Importamos TODOS los componentes que vas a usar en el HTML
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { MoviesComponent } from './components/movies/movies.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true, // Esto es vital
  imports: [
    // 2. Aquí los registramos para que el HTML los reconozca
    HeaderComponent,
    HeroComponent,
    MoviesComponent,
    BenefitsComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'streamflix-landing';
}