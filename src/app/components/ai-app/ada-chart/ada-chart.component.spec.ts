import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdaChartComponent } from './ada-chart.component';

describe('AdaChartComponent', () => {
  let component: AdaChartComponent;
  let fixture: ComponentFixture<AdaChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdaChartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdaChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
