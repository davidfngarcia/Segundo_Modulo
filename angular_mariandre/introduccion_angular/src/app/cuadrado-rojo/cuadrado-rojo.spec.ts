import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CuadradoRojo } from './cuadrado-rojo';

describe('CuadradoRojo', () => {
  let component: CuadradoRojo;
  let fixture: ComponentFixture<CuadradoRojo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuadradoRojo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CuadradoRojo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
