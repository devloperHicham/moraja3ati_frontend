import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCaissesComponent } from './add-caisses.component';

describe('AddCaissesComponent', () => {
  let component: AddCaissesComponent;
  let fixture: ComponentFixture<AddCaissesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddCaissesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddCaissesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
