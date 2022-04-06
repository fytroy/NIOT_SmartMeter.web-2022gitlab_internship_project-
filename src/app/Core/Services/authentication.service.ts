import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(
    private http: HttpClient
  ) {

  }

  // Turn on and off meter
  meterPower(
    imei: string,
    status: string
  ) {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      }),
    };
    console.log(imei)
    return this.http.post<any>(`http://62.12.119.206:8088/v1/meter/power`,
      {
        imei: imei,
        status: status
      },
      httpOptions
    );
  }

}
