import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ CommonModule],
  templateUrl: './app.html',
})
export class App {
  usuario=[
    {
      titulo:'usuario 1',
      nombre:'Martha Diaz' ,
      edad: 20 ,
      sexo: 'femenina' ,
      gmail: "martha.diaz@gmail.com",
      profesion:'Estudiante'
    },
    {
      titulo:'usuario 2',
      nombre:'Juan Hernández' ,
      edad: 18 ,
      sexo: 'masculino' ,
      gmail: "juanhernandez015@gmail.com",
      profesion:'Estudiante'
    },
   {
      titulo:'usuario 3',
      nombre:'kéline Urias' ,
      edad: 19 ,
      sexo: 'Femenino' ,
      gmail: "juanhernandez015@gmail.com",
      profesion:'Estudiante'
    },
  ]
}
