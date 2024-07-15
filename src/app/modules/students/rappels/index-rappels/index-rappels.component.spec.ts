import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexRappelsComponent } from './index-rappels.component';

describe('IndexRappelsComponent', () => {
  let component: IndexRappelsComponent;
  let fixture: ComponentFixture<IndexRappelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexRappelsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexRappelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
