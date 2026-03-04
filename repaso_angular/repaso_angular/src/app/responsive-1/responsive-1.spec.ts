import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Responsive1 } from './responsive-1';

describe('Responsive1', () => {
  let component: Responsive1;
  let fixture: ComponentFixture<Responsive1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Responsive1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Responsive1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
