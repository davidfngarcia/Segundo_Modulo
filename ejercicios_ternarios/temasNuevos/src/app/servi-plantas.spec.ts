import { TestBed } from '@angular/core/testing';

import { ServiPlantas } from './servi-plantas';

describe('ServiPlantas', () => {
  let service: ServiPlantas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiPlantas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
