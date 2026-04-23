import { Component } from '@angular/core';

@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.css']
})
export class BenefitsComponent {
  benefits = [
    'Contenido ilimitado',
    'Sin anuncios',
    'Disponible 24/7',
    'Multiplataforma'
  ];
}