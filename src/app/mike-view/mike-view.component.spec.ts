import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MikeViewComponent } from './mike-view.component';

describe('MikeViewComponent', () => {
  let component: MikeViewComponent;
  let fixture: ComponentFixture<MikeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MikeViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MikeViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
