import { Injectable } from '@angular/core';
import { IMqttMessage, MqttService } from 'ngx-mqtt';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DevicemqttService {
  private endpoint: string;

  constructor(
    // private _mqttService: MqttService,
  ) {
    this.endpoint = 'events';
  }

  // topic(deviceId: string): Observable<IMqttMessage> {
  //   let topicName = `http://pl.numeraliot.com:4040/topic/meter/state/861245057041047`;
  //   return this._mqttService.observe(topicName);
  // }
}
