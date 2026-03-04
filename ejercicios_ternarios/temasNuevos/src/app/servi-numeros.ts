import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiNumeros {
  getNumeros(){
    return[
      {numero:1},
      {numero:2},
      {numero:3}
    ]
  }
}
