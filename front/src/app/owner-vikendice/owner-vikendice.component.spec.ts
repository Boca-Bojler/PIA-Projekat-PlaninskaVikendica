import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerVikendiceComponent } from './owner-vikendice.component';

describe('OwnerVikendiceComponent', () => {
  let component: OwnerVikendiceComponent;
  let fixture: ComponentFixture<OwnerVikendiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnerVikendiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnerVikendiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
