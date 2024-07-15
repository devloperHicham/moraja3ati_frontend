import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexLevelsComponent } from './index-levels.component';

describe('IndexLevelsComponent', () => {
  let component: IndexLevelsComponent;
  let fixture: ComponentFixture<IndexLevelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexLevelsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexLevelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
