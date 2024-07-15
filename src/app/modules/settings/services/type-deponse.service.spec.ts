import { TestBed } from '@angular/core/testing';

import { TypeDeponseService } from './type-deponse.service';

describe('TypeDeponseService', () => {
  let service: TypeDeponseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TypeDeponseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
