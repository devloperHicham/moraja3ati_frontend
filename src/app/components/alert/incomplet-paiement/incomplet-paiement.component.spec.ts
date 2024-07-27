import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncompletPaiementComponent } from './incomplet-paiement.component';

describe('IncompletPaiementComponent', () => {
  let component: IncompletPaiementComponent;
  let fixture: ComponentFixture<IncompletPaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncompletPaiementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncompletPaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
