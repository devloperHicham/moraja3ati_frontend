import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAbsTeachersComponent } from './add-abs-teachers.component';

describe('AddAbsTeachersComponent', () => {
  let component: AddAbsTeachersComponent;
  let fixture: ComponentFixture<AddAbsTeachersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAbsTeachersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddAbsTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
