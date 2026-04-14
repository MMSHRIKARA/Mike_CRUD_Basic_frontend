import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddmikeComponent } from './addmike.component';

describe('AddmikeComponent', () => {
  let component: AddmikeComponent;
  let fixture: ComponentFixture<AddmikeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddmikeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddmikeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
