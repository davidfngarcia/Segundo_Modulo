import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //  valor= 0;
  // btnAumentar(){
  //   this.valor= ++this.valor
  // }

  // btnReset(){
  //   this.valor= 0
  // }

  // btnDisminuir(){
  //   this.valor= --this.valor
  // }

  posicionActual = 0;
  imagenes = [
    "https://artstreet.com.ua/files/resized/products/f179d6f0730b69618429ab8aabf4bc15729b5d77.1800x1800w.jpg",
    "https://i.pinimg.com/236x/8d/c6/d9/8dc6d9c2780197d63f5a943ab8ef518f.jpg",
    "https://i.pinimg.com/736x/e4/37/86/e43786377ec399d4447017df953c40af.jpg"

  ];

  btnRetroceder() {
    this.posicionActual= (this.posicionActual === 0 ? this.imagenes.length - 1 : this.posicionActual-1);
  };

  btnSiguiente(){
    this.posicionActual= (this.posicionActual === this.imagenes.length -1 ? 0 : this.posicionActual +1);
  };


}
