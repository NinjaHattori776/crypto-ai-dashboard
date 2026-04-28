import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { AIAppComponent } from './components/ai-app/ai-app.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthGuard } from './guards/auth.guard';
import { AuthInterceptor } from './interceptor/auth.interceptor';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ToastrModule } from 'ngx-toastr';
import { NgApexchartsModule } from 'ng-apexcharts';
import { BtcChartComponent } from './components/ai-app/btc-chart/btc-chart.component';
import { AdaChartComponent } from './components/ai-app/ada-chart/ada-chart.component';
import { EthChartComponent } from './components/ai-app/eth-chart/eth-chart.component';
import { BtcPriceChartComponent } from './components/ai-app/btc-price-chart/btc-price-chart.component';
import { EthPriceChartComponent } from './components/ai-app/eth-price-chart/eth-price-chart.component';
import { NgxPaginationModule } from 'ngx-pagination';
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    AIAppComponent,
    BtcChartComponent,
    AdaChartComponent,
    EthChartComponent,
    BtcPriceChartComponent,
    EthPriceChartComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    NgxSpinnerModule,
    ToastrModule.forRoot(),
    NgApexchartsModule,
    NgxPaginationModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    AuthGuard
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
