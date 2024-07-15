import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGroupesComponent } from './add-groupes.component';

describe('AddGroupesComponent', () => {
  let component: AddGroupesComponent;
  let fixture: ComponentFixture<AddGroupesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddGroupesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddGroupesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
