import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditMatiersComponent } from './edit-matiers.component';

describe('EditMatiersComponent', () => {
  let component: EditMatiersComponent;
  let fixture: ComponentFixture<EditMatiersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditMatiersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditMatiersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
