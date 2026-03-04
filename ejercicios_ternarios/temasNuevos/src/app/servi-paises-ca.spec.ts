import { TestBed } from '@angular/core/testing';

import { ServiPaisesCA } from './servi-paises-ca';

describe('ServiPaisesCA', () => {
  let service: ServiPaisesCA;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiPaisesCA);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
