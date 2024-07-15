import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceiptPaiementStudentsComponent } from './receipt-paiement-students.component';

describe('ReceiptPaiementStudentsComponent', () => {
  let component: ReceiptPaiementStudentsComponent;
  let fixture: ComponentFixture<ReceiptPaiementStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReceiptPaiementStudentsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReceiptPaiementStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
