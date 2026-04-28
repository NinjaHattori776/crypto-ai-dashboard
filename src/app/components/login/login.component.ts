import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;
  submitted = false;
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private spinner: NgxSpinnerService,
    private toast: ToastrService,
  ) { }

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/app']);
    }
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.email, Validators.required, Validators.pattern(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)]],
      password: ['', Validators.required]
    });
  }

  isValid(controlName): boolean {
    return this.loginForm.get(controlName).invalid && this.loginForm.get(controlName).touched;
  }

  get f(): any { return this.loginForm.controls; }

  onLogin(): void {
    this.submitted = true;
    // stop here if form is invalid
    if (this.loginForm.invalid) {
      return;
    }

    this.spinner.show();

    this.authService.Login(this.loginForm.value)
      .subscribe(
        (res: any) => {
          // console.log({ res });
          if (res.status) {
            // console.log('login', res);
            localStorage.setItem('Token', res?.data?.token);
            localStorage.setItem('loggedInUser', JSON.stringify(res.data));
            this.loginForm.reset();
            this.submitted = false;
            this.spinner.hide();
            this.router.navigate(['/app']);
            this.toast.success(`${res.message}`, 'Success');
          } else {
            this.spinner.hide();
            this.submitted = false;
            this.toast.error(`${res.message}`, 'Error');
          }
        },
        (error) => {
          // console.log(error);
          this.spinner.hide();
          this.submitted = false;
          this.toast.error(`Invalid Credentials!`, 'Error');
        }
      );

  }

}
