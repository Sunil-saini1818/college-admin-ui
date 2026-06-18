import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministrativeArea } from './administrative-area';

describe('AdministrativeArea', () => {
  let component: AdministrativeArea;
  let fixture: ComponentFixture<AdministrativeArea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdministrativeArea],
    }).compileComponents();

    fixture = TestBed.createComponent(AdministrativeArea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
