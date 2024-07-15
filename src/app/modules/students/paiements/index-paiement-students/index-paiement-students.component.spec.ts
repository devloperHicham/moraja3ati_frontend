import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexPaiementStudentsComponent } from './index-paiement-students.component';

describe('IndexPaiementStudentsComponent', () => {
  let component: IndexPaiementStudentsComponent;
  let fixture: ComponentFixture<IndexPaiementStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexPaiementStudentsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexPaiementStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
