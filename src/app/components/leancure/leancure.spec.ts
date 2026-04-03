import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leancure } from './leancure';

describe('Leancure', () => {
  let component: Leancure;
  let fixture: ComponentFixture<Leancure>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leancure],
    }).compileComponents();

    fixture = TestBed.createComponent(Leancure);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
