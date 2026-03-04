import { TestBed } from '@angular/core/testing';

import { ServiNumeros } from './servi-numeros';

describe('ServiNumeros', () => {
  let service: ServiNumeros;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiNumeros);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
