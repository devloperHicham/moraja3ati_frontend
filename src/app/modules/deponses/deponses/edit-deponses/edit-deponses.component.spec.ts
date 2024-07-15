import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDeponsesComponent } from './edit-deponses.component';

describe('EditDeponsesComponent', () => {
  let component: EditDeponsesComponent;
  let fixture: ComponentFixture<EditDeponsesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDeponsesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDeponsesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
