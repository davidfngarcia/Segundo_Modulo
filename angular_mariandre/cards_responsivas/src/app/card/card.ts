import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrls: ['./card.css']
})
export class CardComponent {
  cartas = [
    {
      titulo: 'JavaScript',
      imagen: 'https://www.squash.io/wp-content/uploads/2023/11/javascript-series.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
    {
      titulo: 'JavaScript',
      imagen: 'https://www.squash.io/wp-content/uploads/2023/11/javascript-series.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
    {
      titulo: 'JavaScript',
      imagen: 'https://www.squash.io/wp-content/uploads/2023/11/javascript-series.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
    {
      titulo: 'JavaScript',
      imagen: 'https://www.squash.io/wp-content/uploads/2023/11/javascript-series.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },{
      titulo: 'JavaScript',
      imagen: 'https://www.squash.io/wp-content/uploads/2023/11/javascript-series.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },{
      titulo: 'JavaScript',
      imagen: 'https://www.squash.io/wp-content/uploads/2023/11/javascript-series.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
  ];
}
