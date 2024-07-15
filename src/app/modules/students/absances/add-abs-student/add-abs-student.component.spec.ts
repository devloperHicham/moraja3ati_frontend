import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAbsStudentComponent } from './add-abs-student.component';

describe('AddAbsStudentComponent', () => {
  let component: AddAbsStudentComponent;
  let fixture: ComponentFixture<AddAbsStudentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAbsStudentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddAbsStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
