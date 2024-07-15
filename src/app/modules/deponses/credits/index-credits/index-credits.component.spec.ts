import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexCreditsComponent } from './index-credits.component';

describe('IndexCreditsComponent', () => {
  let component: IndexCreditsComponent;
  let fixture: ComponentFixture<IndexCreditsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexCreditsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexCreditsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
