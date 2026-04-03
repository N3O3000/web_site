import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarkemColos } from './markem-colos';

describe('MarkemColos', () => {
  let component: MarkemColos;
  let fixture: ComponentFixture<MarkemColos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarkemColos],
    }).compileComponents();

    fixture = TestBed.createComponent(MarkemColos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
