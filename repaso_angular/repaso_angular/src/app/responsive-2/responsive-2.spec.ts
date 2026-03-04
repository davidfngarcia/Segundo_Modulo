import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Responsive2 } from './responsive-2';

describe('Responsive2', () => {
  let component: Responsive2;
  let fixture: ComponentFixture<Responsive2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Responsive2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Responsive2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
