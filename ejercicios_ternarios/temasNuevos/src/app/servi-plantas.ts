import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiPlantas {
  getPlantas(){
    return[
      {numero:1, planta:'suculentas'},
      {numero:2, planta:'girasoles'},
      {numero:3, planta:'tulipanes'}
    ]
  }
}
