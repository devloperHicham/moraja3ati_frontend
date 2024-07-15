import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAffectStudentComponent } from './add-affect-student.component';

describe('AddAffectStudentComponent', () => {
  let component: AddAffectStudentComponent;
  let fixture: ComponentFixture<AddAffectStudentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAffectStudentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddAffectStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
