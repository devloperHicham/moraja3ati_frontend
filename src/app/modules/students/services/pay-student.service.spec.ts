import { TestBed } from '@angular/core/testing';

import { PayStudentService } from './pay-student.service';

describe('PayStudentService', () => {
  let service: PayStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
