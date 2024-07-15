import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAbsTeachersComponent } from './edit-abs-teachers.component';

describe('EditAbsTeachersComponent', () => {
  let component: EditAbsTeachersComponent;
  let fixture: ComponentFixture<EditAbsTeachersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAbsTeachersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditAbsTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
