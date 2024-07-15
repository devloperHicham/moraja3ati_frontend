import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRappelsComponent } from './add-rappels.component';

describe('AddRappelsComponent', () => {
  let component: AddRappelsComponent;
  let fixture: ComponentFixture<AddRappelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddRappelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddRappelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
