import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Erelia } from './erelia';

describe('Erelia', () => {
  let component: Erelia;
  let fixture: ComponentFixture<Erelia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Erelia],
    }).compileComponents();

    fixture = TestBed.createComponent(Erelia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
