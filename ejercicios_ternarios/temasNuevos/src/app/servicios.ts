import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Servicios {
  getUsuario(){
    return[
      {id:1, nombre:'Pedro'},
      {id:2, nombre:'José'},
      {id:3, nombre:'Juan'}
    ]
  }
  
}
