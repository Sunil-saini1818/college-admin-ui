import { TestBed } from '@angular/core/testing';

import { TotalArea } from './total-area';

describe('TotalArea', () => {
  let service: TotalArea;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TotalArea);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
