import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerRezervacijeComponent } from './owner-rezervacije.component';

describe('OwnerRezervacijeComponent', () => {
  let component: OwnerRezervacijeComponent;
  let fixture: ComponentFixture<OwnerRezervacijeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnerRezervacijeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnerRezervacijeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
