import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cuarto-div',
  imports: [CommonModule],
  templateUrl: './cuarto-div.html',
  styles: ``
})
export class CuartoDiv {
    cartas = [
    {
      titulo: 'Tulipanes',
      imagen: 'https://dife.pe/921-large_default/ramo-de-12-tulipanes.jpg',
    },
    {
      titulo: 'Orquídeas',
      imagen: 'https://i.pinimg.com/736x/c1/2d/e1/c12de18eb2b9ce2f7d857e6fcd938916.jpg',
    },
    {
      titulo: 'Lirios',
      imagen: 'https://www.kukyflor.com/7731-large_default/ramo-10-lilium-perfumados.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
  ];
}


