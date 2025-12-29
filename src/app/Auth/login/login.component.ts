import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
// import { ToastrService } from 'ngx-toastr';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/Core/Services/authentication.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  focus;
  focus1;
  loginForm: UntypedFormGroup;
  loading = false;
  submitted = false;
  // returnUrl: string;
  meterStatus: any;
  imei = "861245057074816";
  status = "on";

  constructor(
    private formBuilder: UntypedFormBuilder,
    private auth: AuthenticationService,
    // private toastr: ToastrService
    private http: HttpClient




  ) { }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });

    // reset login status
    // this.auth.logout();

    // get return url from route parameters or default to '/'
    // this.returnUrl = this.route.snapshot.queryParams.returnUrl || '/';

  }

  get f() { return this.loginForm.controls; }
  onSubmit() { }

  // powerOnOffMeter(imei: any, status: any) {
  //   this.auth.meterPower(this.imei, this.status),
  //     data => {
  //       if (data !== null && data !== undefined) {
  //         this.meterStatus = data;
  //         console.log(data, "data data");

  //         if (this.status === "off") {
  //           // this.toastr.success('Success', 'Meter turned off')
  //         }
  //         if (this.status === "on") {
  //           // this.toastr.success('Success', 'Meter turned on')
  //         } else {
  //           // this.toastr.error('Could not get reposnse, please try again')
  //         }
  //       }
  //     }, error => {
  //       console.log(error)
  //       // this.toastr.error();
  //     }
  // }
  // powerOnOffMeter(
  //   // imei: string,
  //   // status: string
  // ) {
  //   const httpOptions = {
  //     headers: new HttpHeaders({
  //       'Content-Type': 'application/json'
  //     }),
  //   };
  //   console.log(this.imei)
  //   return this.http.post<any>(`http://62.12.119.206:8088/v1/meter/power`,
  //     {
  //       imei: this.imei,
  //       status: this.status
  //     },
  //     httpOptions
  //   );
  // }


  // Turn meter on and off
  powerOnOffMeter(imei: any, status: any) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': '*/*',
      }),
    };
    this.http.post('http://62.12.119.206:8088/v1/meter/power', {
      imei: this.imei,
      status: this.status
    }, httpOptions).subscribe((res: any[]) => {
      console.log(res, "response 1");
    });
  }

}






