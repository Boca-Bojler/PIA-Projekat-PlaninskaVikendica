import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TouristVikendicaDetailComponent } from './tourist-vikendica-detail.component';

describe('TouristVikendicaDetailComponent', () => {
  let component: TouristVikendicaDetailComponent;
  let fixture: ComponentFixture<TouristVikendicaDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TouristVikendicaDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TouristVikendicaDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
