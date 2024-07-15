import { TestBed } from '@angular/core/testing';

import { AbsStudentService } from './abs-student.service';

describe('AbsStudentService', () => {
  let service: AbsStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AbsStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
