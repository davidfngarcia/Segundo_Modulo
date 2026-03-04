import { Component, signal } from '@angular/core';
import { Logotipo } from './logotipo/logotipo';
import { PieDePagina } from './pie-de-pagina/pie-de-pagina';
import { PrimerDiv } from './primer-div/primer-div';
import { SegundoDiv } from './segundo-div/segundo-div';
import { TercerDiv } from './tercer-div/tercer-div';
import { CuartoDiv } from './cuarto-div/cuarto-div';
import { QuintoDiv } from './quinto-div/quinto-div';
import { SextoDiv } from './sexto-div/sexto-div';

@Component({
  selector: 'app-root',
  imports: [Logotipo,PieDePagina,PrimerDiv,SegundoDiv,TercerDiv,CuartoDiv,QuintoDiv,SextoDiv],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('boceto_web');
}
