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

  colorInicial= 'bg-orange-500'//
  onclick(){
    this.colorInicial= 'bg-blue-500'
  }

  dobleClick(){
    this.colorInicial='bg-green-500'
  }

  presionarClick(){
    this.colorInicial='bg-pink-500'
  }

  soltarClick(){
    this.colorInicial= 'bg-yellow-500'
  }

  colocarClick(){
    this.colorInicial= 'bg-black'
  }

  moverClick(){
    this.colorInicial= 'bg-red-500'
  }
}