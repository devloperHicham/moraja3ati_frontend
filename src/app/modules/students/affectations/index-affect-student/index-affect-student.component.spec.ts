import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexAffectStudentComponent } from './index-affect-student.component';

describe('IndexAffectStudentComponent', () => {
  let component: IndexAffectStudentComponent;
  let fixture: ComponentFixture<IndexAffectStudentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexAffectStudentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexAffectStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
