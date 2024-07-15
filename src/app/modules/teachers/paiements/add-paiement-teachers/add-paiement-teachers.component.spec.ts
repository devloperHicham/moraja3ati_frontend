import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPaiementTeachersComponent } from './add-paiement-teachers.component';

describe('AddPaiementTeachersComponent', () => {
  let component: AddPaiementTeachersComponent;
  let fixture: ComponentFixture<AddPaiementTeachersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddPaiementTeachersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddPaiementTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
