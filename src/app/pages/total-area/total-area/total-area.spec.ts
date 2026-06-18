import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TotalArea } from './total-area';

describe('TotalArea', () => {
  let component: TotalArea;
  let fixture: ComponentFixture<TotalArea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TotalArea],
    }).compileComponents();

    fixture = TestBed.createComponent(TotalArea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
