import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Responsive3 } from './responsive-3';

describe('Responsive3', () => {
  let component: Responsive3;
  let fixture: ComponentFixture<Responsive3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Responsive3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Responsive3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
