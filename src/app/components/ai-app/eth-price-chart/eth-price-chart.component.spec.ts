import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EthPriceChartComponent } from './eth-price-chart.component';

describe('EthPriceChartComponent', () => {
  let component: EthPriceChartComponent;
  let fixture: ComponentFixture<EthPriceChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EthPriceChartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EthPriceChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
