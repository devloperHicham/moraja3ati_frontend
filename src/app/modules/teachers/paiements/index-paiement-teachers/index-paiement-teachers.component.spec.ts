import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexPaiementTeachersComponent } from './index-paiement-teachers.component';

describe('IndexPaiementTeachersComponent', () => {
  let component: IndexPaiementTeachersComponent;
  let fixture: ComponentFixture<IndexPaiementTeachersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexPaiementTeachersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexPaiementTeachersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
