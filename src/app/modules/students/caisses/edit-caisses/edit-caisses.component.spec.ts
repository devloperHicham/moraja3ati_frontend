import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCaissesComponent } from './edit-caisses.component';

describe('EditCaissesComponent', () => {
  let component: EditCaissesComponent;
  let fixture: ComponentFixture<EditCaissesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCaissesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditCaissesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
