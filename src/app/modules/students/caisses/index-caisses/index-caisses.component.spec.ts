import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexCaissesComponent } from './index-caisses.component';

describe('IndexCaissesComponent', () => {
  let component: IndexCaissesComponent;
  let fixture: ComponentFixture<IndexCaissesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexCaissesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexCaissesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
