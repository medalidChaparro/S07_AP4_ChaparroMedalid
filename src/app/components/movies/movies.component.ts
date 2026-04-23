import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.css']
})
export class MoviesComponent {
  movies = [
    { 
      title: 'Stranger Things', 
      genre: 'Sci-Fi / Misterio', 
      image: 'https://pics.filmaffinity.com/stranger_things-875025085-large.jpg' 
    },
    { 
      title: 'Boulevard', 
      genre: 'Drama / Romance', 
      image: 'https://sacnkprodpecms.blob.core.windows.net/content/posters/HO00009005.jpg' 
    },
    { 
      title: 'Mi Adorable Demonio', 
      genre: 'K-Drama / Fantasía', 
      image: 'https://i.pinimg.com/474x/ff/34/82/ff3482f678881c4510e1528335f662e1.jpg' 
    },
    { 
      title: 'Avengers: Endgame', 
      genre: 'Acción', 
      image: 'https://gestion.pe/resizer/9tp1ZDII7Af_l8ZPF7c1WA68n5o=/675x1000/smart/filters:format(jpeg):quality(75)/arc-anglerfish-arc2-prod-elcomercio.s3.amazonaws.com/public/TILOGGVDEJCSFOO7S35GEOK7YE.jpg' 
    }
  ];
}