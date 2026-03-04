import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'

interface Persona{
  nombre:string,
  edad:number,
  nacionalidad:string
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule],
  templateUrl: './app.html',
})
export class App {
  nombre: string = '';
  edad: number| null = null;
  nacionalidad: string = '';
  personas: Persona[]=[];

  onSubmit(){
    if(this.nombre.trim() && this.edad !== null && this.edad >= 0 && this.nacionalidad.trim()) {
      this.personas.push({
        nombre: this.nombre.trim(),
        edad: this.edad,
        nacionalidad: this.nacionalidad.trim()
      })

      this.nombre = '',
      this.edad= null,
      this.nacionalidad = ''
    }
  }

  ordenarA_Z(){
    this.personas.sort((a,b)=>a.nombre.localeCompare(b.nombre));
  };

  ordenarZ_A(){
    this.personas.sort((a,b)=>b.nombre.localeCompare(a.nombre));
  }

  OrdenarMenor(){
    this.personas.sort((a,b) => {
      return a.edad - b.edad
    });
  }
  
  ordenarMayor(){
    this.personas.sort((a,b)=>{
      return b.edad -a.edad
    })
  }

  ordenarNacio(){
    this.personas.sort((a,b)=>a.nacionalidad.localeCompare(b.nacionalidad))
  }
}
