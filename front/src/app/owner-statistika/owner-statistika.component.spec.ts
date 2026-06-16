import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerStatistikaComponent } from './owner-statistika.component';

describe('OwnerStatistikaComponent', () => {
  let component: OwnerStatistikaComponent;
  let fixture: ComponentFixture<OwnerStatistikaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnerStatistikaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OwnerStatistikaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
