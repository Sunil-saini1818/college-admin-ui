import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuildArea } from './build-area';

describe('BuildArea', () => {
  let component: BuildArea;
  let fixture: ComponentFixture<BuildArea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildArea],
    }).compileComponents();

    fixture = TestBed.createComponent(BuildArea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
