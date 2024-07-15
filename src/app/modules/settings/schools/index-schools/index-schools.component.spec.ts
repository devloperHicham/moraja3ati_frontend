import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexSchoolsComponent } from './index-schools.component';

describe('IndexSchoolsComponent', () => {
  let component: IndexSchoolsComponent;
  let fixture: ComponentFixture<IndexSchoolsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexSchoolsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexSchoolsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
