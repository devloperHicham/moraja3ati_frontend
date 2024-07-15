import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexCyclesComponent } from './index-cycles.component';

describe('IndexCyclesComponent', () => {
  let component: IndexCyclesComponent;
  let fixture: ComponentFixture<IndexCyclesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexCyclesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexCyclesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
