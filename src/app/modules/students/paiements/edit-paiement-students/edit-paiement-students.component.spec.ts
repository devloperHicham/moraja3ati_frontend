import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPaiementStudentsComponent } from './edit-paiement-students.component';

describe('EditPaiementStudentsComponent', () => {
  let component: EditPaiementStudentsComponent;
  let fixture: ComponentFixture<EditPaiementStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPaiementStudentsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditPaiementStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
