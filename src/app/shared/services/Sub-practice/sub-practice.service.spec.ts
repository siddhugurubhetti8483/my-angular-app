import { TestBed } from '@angular/core/testing';

import { SubPracticeService } from './sub-practice.service';

describe('SubPracticeService', () => {
  let service: SubPracticeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubPracticeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
