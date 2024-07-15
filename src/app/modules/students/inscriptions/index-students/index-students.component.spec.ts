import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexStudentsComponent } from './index-students.component';

describe('IndexStudentsComponent', () => {
  let component: IndexStudentsComponent;
  let fixture: ComponentFixture<IndexStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexStudentsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
