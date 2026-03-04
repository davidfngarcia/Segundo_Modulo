import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms'
import { CommonModule } from '@angular/common';
// import { NgModule } from '@angular/core';


interface persona{
  nombre:string;
  edad:number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
})

export class App {
  nombre: string = '';
  edad: number | null= null;
  personas: persona[] = [];

  onSubmit(){
    if(this.nombre.trim() && this.edad !==null && this.edad >= 0 ){
      this.personas.push({
        nombre: this.nombre.trim(),
        edad: this.edad
      });
      //limpiar formulario
      this.nombre='';
      this.edad=null;
    }
  }
}
