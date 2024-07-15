import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRappelsComponent } from './edit-rappels.component';

describe('EditRappelsComponent', () => {
  let component: EditRappelsComponent;
  let fixture: ComponentFixture<EditRappelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditRappelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditRappelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
