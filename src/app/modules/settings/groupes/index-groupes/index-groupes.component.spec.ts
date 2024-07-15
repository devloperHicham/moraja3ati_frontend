import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexGroupesComponent } from './index-groupes.component';

describe('IndexGroupesComponent', () => {
  let component: IndexGroupesComponent;
  let fixture: ComponentFixture<IndexGroupesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexGroupesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndexGroupesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
