import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTypeDeponsesComponent } from './add-type-deponses.component';

describe('AddTypeDeponsesComponent', () => {
  let component: AddTypeDeponsesComponent;
  let fixture: ComponentFixture<AddTypeDeponsesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTypeDeponsesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddTypeDeponsesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
