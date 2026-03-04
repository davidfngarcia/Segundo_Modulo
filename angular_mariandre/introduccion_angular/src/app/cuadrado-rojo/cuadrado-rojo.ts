import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cuadrado-rojo',
  imports: [CommonModule],
  templateUrl: './cuadrado-rojo.html',
  styleUrls: ['./cuadrado-rojo.css']
})
export class CuadradoRojo {
  colorActual: string = 'bg-red-500';

  colores: string[] = [
    'bg-orange-300',
    'bg-sky-300',
    'bg-yellow-300',
    'bg-pink-300',
    'bg-green-300',
  ];

  cambiarColor(): void {
    const indice = Math.floor(Math.random() * this.colores.length);
    this.colorActual = this.colores[indice];
  }
}
