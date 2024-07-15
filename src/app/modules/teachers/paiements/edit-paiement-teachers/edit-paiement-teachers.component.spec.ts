import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPaiementTeachersComponent } from './edit-paiement-teachers.component';

describe('EditPaiementTeachersComponent', () => {
  let component: EditPaiementTeachersComponent;
  let fixture: ComponentFixture<EditPaiementTeachersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPaiementTeachersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditPaiementTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
