import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAffectStudentComponent } from './edit-affect-student.component';

describe('EditAffectStudentComponent', () => {
  let component: EditAffectStudentComponent;
  let fixture: ComponentFixture<EditAffectStudentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAffectStudentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditAffectStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
