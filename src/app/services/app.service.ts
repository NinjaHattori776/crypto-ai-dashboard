import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class AppService {
  constructor(
    private http: HttpClient,
    private router: Router
  ) { }


  RealTimeNewsFeed(body): any {
    return this.http.post(`${environment.baseUrlAdmin}/app/newsFeed`, body);
  }
  BTCSentiment(body): any {
    return this.http.post(`${environment.baseUrlAdmin}/app/btcSentiment`, body);
  }
  ETHSentiment(body): any {
    return this.http.post(`${environment.baseUrlAdmin}/app/ethSentiment`, body);
  }
  ADASentiment(body): any {
    return this.http.post(`${environment.baseUrlAdmin}/app/adaSentiment`, body);
  }

}

