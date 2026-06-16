import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TouristRezervacijeComponent } from './tourist-rezervacije.component';

describe('TouristRezervacijeComponent', () => {
  let component: TouristRezervacijeComponent;
  let fixture: ComponentFixture<TouristRezervacijeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TouristRezervacijeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TouristRezervacijeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
