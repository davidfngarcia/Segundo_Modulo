import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { CommonModule } from '@angular/common';

interface persona {
  nombre: string;
  edad: number;
  correoElectronico: string;
  comentario: string;
  foto: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
})
export class App {
  nombre: string = '';
  edad: number | null = null;
  correoElectronico: string = '';
  comentario: string = '';
  foto:string='';
  personas: persona[] = [];
  

  onSubmit() {
    if (this.nombre.trim() && this.edad !== null && this.edad >= 0 && this.correoElectronico.toLowerCase() && this.comentario.toLocaleLowerCase()) {
      this.personas.push({
        nombre: this.nombre.trim(),
        edad: this.edad,
        correoElectronico: this.correoElectronico.toLocaleLowerCase(),
        comentario: this.comentario.toLocaleLowerCase(), 
        foto: this.foto
      });
      //limpiar formulario
      this.nombre = '';
      this.edad = null;
      this.correoElectronico = '';
      this.comentario = '';
      this.foto = '';
    }
  }

  eliminarPersona (index:number){
    this.personas.splice(index,1);
  }
};
