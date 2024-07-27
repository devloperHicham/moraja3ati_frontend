import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetardPaiementComponent } from './retard-paiement.component';

describe('RetardPaiementComponent', () => {
  let component: RetardPaiementComponent;
  let fixture: ComponentFixture<RetardPaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetardPaiementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetardPaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
