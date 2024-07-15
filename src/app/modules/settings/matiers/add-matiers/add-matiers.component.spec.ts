import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMatiersComponent } from './add-matiers.component';

describe('AddMatiersComponent', () => {
  let component: AddMatiersComponent;
  let fixture: ComponentFixture<AddMatiersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMatiersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddMatiersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
