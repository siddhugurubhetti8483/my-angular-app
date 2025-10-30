import { TestBed } from '@angular/core/testing';

import { ProjectAllocationService } from './project-allocation.service';

describe('ProjectAllocationService', () => {
  let service: ProjectAllocationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjectAllocationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
