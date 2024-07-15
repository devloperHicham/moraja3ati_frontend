import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexAbsTeachersComponent } from './index-abs-teachers.component';

describe('IndexAbsTeachersComponent', () => {
  let component: IndexAbsTeachersComponent;
  let fixture: ComponentFixture<IndexAbsTeachersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexAbsTeachersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexAbsTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
