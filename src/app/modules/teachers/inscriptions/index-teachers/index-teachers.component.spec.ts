import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexTeachersComponent } from './index-teachers.component';

describe('IndexTeachersComponent', () => {
  let component: IndexTeachersComponent;
  let fixture: ComponentFixture<IndexTeachersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexTeachersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
