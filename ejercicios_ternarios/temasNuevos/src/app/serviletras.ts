import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Serviletras {
  getLetras(){
    return[
      {letra:'a'},
      {letra:'b'},
      {letra:'c'}
    ]
  }
}
