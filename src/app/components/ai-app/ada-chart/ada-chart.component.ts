import { AppService } from './../../../services/app.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import {
  ChartComponent,
  ApexChart,
  ApexAxisChartSeries,
  ApexTitleSubtitle,
  ApexDataLabels,
  ApexFill,
  ApexYAxis,
  ApexXAxis,
  ApexTooltip,
  ApexMarkers,
  ApexAnnotations,
  ApexStroke
} from 'ng-apexcharts';
// import { data } from './series-data';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  markers: ApexMarkers;
  title: ApexTitleSubtitle;
  fill: ApexFill;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  annotations: ApexAnnotations;
  colors: any;
  toolbar: any;
};

@Component({
  selector: 'app-ada-chart',
  templateUrl: './ada-chart.component.html',
  styleUrls: ['./ada-chart.component.css']
})
export class AdaChartComponent implements OnInit {
  @ViewChild('chart', { static: false }) chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;
  count = 0;
  adaSentiments = [];
  constructor(
    private appService: AppService
  ) {
    const test = [
      [1327359600000, 30.95],
      [1327446000000, 31.34]
    ];
    this.initChart(test);
  }
  ngOnInit(): void {
    this.getAdaSentiment(1, 500);
  }

  getAdaSentiment(pageNo: number, pageLength: number): void {
    this.count = this.count + pageLength;
    const payLoad = {
      pageNumber: pageNo,
      pageSize: pageLength
    };
    // console.log('count', this.count);
    this.appService.ADASentiment(payLoad)
      .subscribe((response: any) => {
        if (response.status) {
          // console.log('acha,2', response?.data);
          this.adaSentiments.push(...response?.data?.ada);
          this.initChart(this.adaSentiments);
          // document.getElementById('all').click();
          setTimeout(() => {
            if (response?.data?.ada.length > 0) {
              this.getAdaSentiment(pageNo + 1, 500);
            }
          }, 30000);
          // console.log(response);
        } else {
          this.adaSentiments = [];
        }
      },
        () => {
          this.adaSentiments = [];
        });
  }
  initChart(data): void {
    this.chartOptions = {
      colors: ['#b84644', '#4576b5'],
      series: [
        {
          data: data as any
        }
      ],
      chart: {
        type: 'area',
        height: 350,
        toolbar: {
          show: false,
        }
      },
      dataLabels: {
        enabled: false
      },
      markers: {
        size: 0
      },
      xaxis: {
        type: 'datetime',
        min: undefined,
        tickAmount: 6
      },
      tooltip: {
        x: {
          format: 'dd MMM yyyy'
        }
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.9,
          stops: [0, 100]
        }
      }
    };
  }

}
