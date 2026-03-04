import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  card = [
    {
      titulo: 'Los Jardines de la luna',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEeNfSBnNGo7ZJUqYv2j3NZ93GyrtXV1f45A&s',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
    {
      titulo: 'JavaScript',
      imagen: 'https://m.media-amazon.com/images/I/91f2yBIUuaL._SY425_.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
    {
      titulo: 'JavaScript',
      imagen: 'https://m.media-amazon.com/images/I/811NpPSdtgL._SY425_.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
    {
      titulo: 'JavaScript',
      imagen: 'https://m.media-amazon.com/images/I/81nL3Yds+CL._SY425_.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },{
      titulo: 'JavaScript',
      imagen: 'https://m.media-amazon.com/images/I/91awumBr4xL._SY425_.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },{
      titulo: 'JavaScript',
      imagen: 'https://m.media-amazon.com/images/I/81vaq6KzMNL._SY425_.jpg',
      parrafo: 'lenguaje de programación que aporta interactividad y dinamismo a las páginas web, ya que se encarga de modificar y actualizar el contenido de HTML y CSS.',
    },
  ];
  posicionActual= 0;
    btnRetroceder() {
    this.posicionActual= (this.posicionActual === 0 ? this.card.length - 1 : this.posicionActual-1);
  };

  btnSiguiente(){
    this.posicionActual= (this.posicionActual === this.card.length -1 ? 0 : this.posicionActual +1);
  };
}
