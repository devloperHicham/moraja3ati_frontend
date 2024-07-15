import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexDeponsesComponent } from './index-deponses.component';

describe('IndexDeponsesComponent', () => {
  let component: IndexDeponsesComponent;
  let fixture: ComponentFixture<IndexDeponsesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexDeponsesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexDeponsesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
