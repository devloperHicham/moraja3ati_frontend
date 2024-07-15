import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexAbsStudentComponent } from './index-abs-student.component';

describe('IndexAbsStudentComponent', () => {
  let component: IndexAbsStudentComponent;
  let fixture: ComponentFixture<IndexAbsStudentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexAbsStudentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexAbsStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
