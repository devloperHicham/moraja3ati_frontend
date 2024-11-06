import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoricPaiementStudentsComponent } from './historic-paiement-students.component';

describe('HistoricPaiementStudentsComponent', () => {
  let component: HistoricPaiementStudentsComponent;
  let fixture: ComponentFixture<HistoricPaiementStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricPaiementStudentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoricPaiementStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
