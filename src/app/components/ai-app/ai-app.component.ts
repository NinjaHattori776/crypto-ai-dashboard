import { AppService } from './../../services/app.service';
import { AuthService } from 'src/app/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-ai-app',
  templateUrl: './ai-app.component.html',
  styleUrls: ['./ai-app.component.css']
})
export class AIAppComponent implements OnInit {

  newsFeed = [];
  pageNo = 1;
  count = 0;
  constructor(
    public authService: AuthService,
    private appService: AppService,
    private spinner: NgxSpinnerService,
  ) { }

  ngOnInit(): void {
    this.spinner.show();
    this.getNewsFeed(1, 496);
    setTimeout(() => {
      this.spinner.hide();
    }, 3000);
  }

  getNewsFeed(pageNo: number, pageLength: number): void {
    this.count = this.count + pageLength;
    const payLoad = {
      pageNumber: pageNo,
      pageSize: pageLength
    };
    // console.log('count', this.count);
    this.appService.RealTimeNewsFeed(payLoad)
      .subscribe((response: any) => {
        if (response.status) {
          this.newsFeed.push(...response?.data?.newsFeed);
          setTimeout(() => {
            if (response?.data?.newsFeed.length > 0) {
              this.getNewsFeed(pageNo + 1, 500);
            }
          }, 60000);
          // console.log(response);
        } else {
          this.newsFeed = [];
        }
      },
        () => {
          this.newsFeed = [];
        });
  }
}
