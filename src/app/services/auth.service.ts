import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private router: Router
  ) { }


  Login(body): any {
    return this.http.post(`${environment.baseUrlAdmin}/users/login`, body);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('Token');
  }

  logOut(): void {
    localStorage.removeItem('Token');
    localStorage.removeItem('ExpiryTime');
    this.router.navigate(['/']);
  }

}

