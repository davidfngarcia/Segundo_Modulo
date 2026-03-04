import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { Servicios } from './servicios';
import { ServiNumeros } from './servi-numeros';
import { ServiPaisesCA } from './servi-paises-ca';
import { Serviletras } from './serviletras';
import { ServiPlantas } from './servi-plantas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class listaUsuario implements OnInit {
  usuarios: any[]=[];
  plantas: any[]=[];
  numeros: any[]=[];
  letras: any[]=[];
  paisesCa: any[]=[];

  constructor(
    private usuariosServicios:Servicios,
    private plantasServiPlantas:ServiPlantas,
    private numerosServiNumeros:ServiNumeros,
    private letrasServiletras:Serviletras,
    private paisesCaServiPaisesCA:ServiPaisesCA){};

  ngOnInit() {
    this.usuarios= this.usuariosServicios.getUsuario(); 
    this.plantas= this.plantasServiPlantas.getPlantas();
    this.numeros= this.numerosServiNumeros.getNumeros();
    this.letras= this.letrasServiletras.getLetras(); 
    this.paisesCa= this.paisesCaServiPaisesCA.getPaises();
  }
 
};