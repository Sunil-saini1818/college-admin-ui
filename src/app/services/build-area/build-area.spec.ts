import { TestBed } from '@angular/core/testing';

import { BuildAreaService } from './build-area.service';

describe('BuildAreaService', () => {
  let service: BuildAreaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildAreaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});