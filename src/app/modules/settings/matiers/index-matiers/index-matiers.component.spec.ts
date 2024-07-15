import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexMatiersComponent } from './index-matiers.component';

describe('IndexMatiersComponent', () => {
  let component: IndexMatiersComponent;
  let fixture: ComponentFixture<IndexMatiersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexMatiersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexMatiersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
