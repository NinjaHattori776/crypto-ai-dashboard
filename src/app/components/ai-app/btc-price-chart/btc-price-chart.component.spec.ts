import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BtcPriceChartComponent } from './btc-price-chart.component';

describe('BtcPriceChartComponent', () => {
  let component: BtcPriceChartComponent;
  let fixture: ComponentFixture<BtcPriceChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BtcPriceChartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BtcPriceChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
