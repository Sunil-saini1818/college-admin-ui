import { TestBed } from '@angular/core/testing';

import { AdministrativeArea } from './administrative-area';

describe('AdministrativeArea', () => {
  let service: AdministrativeArea;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdministrativeArea);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
