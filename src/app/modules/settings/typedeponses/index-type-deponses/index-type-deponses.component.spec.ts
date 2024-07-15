import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexTypeDeponsesComponent } from './index-type-deponses.component';

describe('IndexTypeDeponsesComponent', () => {
  let component: IndexTypeDeponsesComponent;
  let fixture: ComponentFixture<IndexTypeDeponsesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexTypeDeponsesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexTypeDeponsesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
