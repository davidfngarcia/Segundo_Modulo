import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Responsive1 } from './responsive-1/responsive-1';
import { Responsive2 } from './responsive-2/responsive-2';
import { Responsive3 } from './responsive-3/responsive-3';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Responsive1,Responsive2,Responsive3],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('repaso_angular');
}
