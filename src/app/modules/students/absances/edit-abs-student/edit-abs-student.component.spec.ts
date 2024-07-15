import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAbsStudentComponent } from './edit-abs-student.component';

describe('EditAbsStudentComponent', () => {
  let component: EditAbsStudentComponent;
  let fixture: ComponentFixture<EditAbsStudentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAbsStudentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditAbsStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
