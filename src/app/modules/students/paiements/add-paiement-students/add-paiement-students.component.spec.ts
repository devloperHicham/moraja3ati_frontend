import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPaiementStudentsComponent } from './add-paiement-students.component';

describe('AddPaiementStudentsComponent', () => {
  let component: AddPaiementStudentsComponent;
  let fixture: ComponentFixture<AddPaiementStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddPaiementStudentsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddPaiementStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
