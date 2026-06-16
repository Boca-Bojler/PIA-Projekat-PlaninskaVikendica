import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerVikendicaDetailComponent } from './owner-vikendica-detail.component';

describe('OwnerVikendicaDetailComponent', () => {
  let component: OwnerVikendicaDetailComponent;
  let fixture: ComponentFixture<OwnerVikendicaDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnerVikendicaDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnerVikendicaDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
