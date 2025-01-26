import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnulerPaiementStudentsComponent } from './annuler-paiement-students.component';

describe('AnnulerPaiementStudentsComponent', () => {
  let component: AnnulerPaiementStudentsComponent;
  let fixture: ComponentFixture<AnnulerPaiementStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnulerPaiementStudentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnnulerPaiementStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
