import { TestBed } from '@angular/core/testing';

import { AffectStudentService } from './affect-student.service';

describe('AffectStudentService', () => {
  let service: AffectStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AffectStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
