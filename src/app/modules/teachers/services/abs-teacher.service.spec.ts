import { TestBed } from '@angular/core/testing';

import { AbsTeacherService } from './abs-teacher.service';

describe('AbsTeacherService', () => {
  let service: AbsTeacherService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AbsTeacherService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
