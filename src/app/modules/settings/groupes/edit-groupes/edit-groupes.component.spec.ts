import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditGroupesComponent } from './edit-groupes.component';

describe('EditGroupesComponent', () => {
  let component: EditGroupesComponent;
  let fixture: ComponentFixture<EditGroupesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditGroupesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditGroupesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
