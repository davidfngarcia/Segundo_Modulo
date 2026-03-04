import { TestBed } from '@angular/core/testing';

import { Serviletras } from './serviletras';

describe('Serviletras', () => {
  let service: Serviletras;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Serviletras);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
