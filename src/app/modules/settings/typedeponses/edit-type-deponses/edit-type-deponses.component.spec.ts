import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTypeDeponsesComponent } from './edit-type-deponses.component';

describe('EditTypeDeponsesComponent', () => {
  let component: EditTypeDeponsesComponent;
  let fixture: ComponentFixture<EditTypeDeponsesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTypeDeponsesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditTypeDeponsesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
