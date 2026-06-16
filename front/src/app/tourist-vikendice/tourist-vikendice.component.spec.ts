import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TouristVikendiceComponent } from './tourist-vikendice.component';

describe('TouristVikendiceComponent', () => {
  let component: TouristVikendiceComponent;
  let fixture: ComponentFixture<TouristVikendiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TouristVikendiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TouristVikendiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
