import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ignition } from './ignition';

describe('Ignition', () => {
  let component: Ignition;
  let fixture: ComponentFixture<Ignition>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ignition],
    }).compileComponents();

    fixture = TestBed.createComponent(Ignition);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
