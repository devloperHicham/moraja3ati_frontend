import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDeponsesComponent } from './add-deponses.component';

describe('AddDeponsesComponent', () => {
  let component: AddDeponsesComponent;
  let fixture: ComponentFixture<AddDeponsesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddDeponsesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddDeponsesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
