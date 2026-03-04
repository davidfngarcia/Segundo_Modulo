import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiPaisesCA {
  getPaises(){
    return[
      {pais:'Belice'},
      {pais:'Guatemala'},
      {pais:'El Salvador'},
      {pais:'Honduras'},
      {pais:'Nicaragua'},
      {pais:'Costa Rica'},
      {pais:'Panamá'}
    ]
  }
}
