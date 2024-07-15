import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCyclesComponent } from './edit-cycles.component';

describe('EditCyclesComponent', () => {
  let component: EditCyclesComponent;
  let fixture: ComponentFixture<EditCyclesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCyclesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditCyclesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
