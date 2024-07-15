import { TestBed } from '@angular/core/testing';

import { DeponseService } from './deponse.service';

describe('DeponseService', () => {
  let service: DeponseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeponseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
