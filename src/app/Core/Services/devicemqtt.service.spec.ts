import { TestBed } from '@angular/core/testing';

import { DevicemqttService } from './devicemqtt.service';

describe('DevicemqttService', () => {
  let service: DevicemqttService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DevicemqttService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
