import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CuadradoRojo } from './cuadrado-rojo/cuadrado-rojo';
import { Productos } from './formularios/productos/productos';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Productos,CuadradoRojo,Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('introduccion_angular');
}
