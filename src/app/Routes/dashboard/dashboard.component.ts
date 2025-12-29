import { Component, OnInit } from '@angular/core';
import { Subscription, timer } from 'rxjs';
import { IMqttMessage } from 'ngx-mqtt';
import { DevicemqttService } from 'src/app/Core/Services/devicemqtt.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ModalDismissReasons, NgbDate, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { switchMap } from 'rxjs/operators';



@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  fromDate: NgbDate;
  toDate: NgbDate;
  hoveredDate: NgbDate;
  closeResult: string;
  model1: NgbDate;
  model2: NgbDate;



  focus2;
  focus3;
  focus4;

  focus;
  focus1;
  focus5;
  // Forms 

  turnOnorOffForm: UntypedFormGroup;
  rechargeForm: UntypedFormGroup;
  changeModeForm: UntypedFormGroup;
  getBalanceForm: UntypedFormGroup
  submitted = false;
  loading = false;
  // imei: any;
  // status: any;
  meterStatus: boolean;
  checked: any;
  loadUnits: boolean = false;
  imei: any;
  status: any;
  turnOn: boolean;
  rechargeRes: any[];
  amount: any;
  mode: any;
  dataLoading: boolean;
  subscription: any;
  meterData: any;
  meterData1: Object;
  dateNow: Date = new Date();
  topicDetails: any;
  stateTopic: any;
  meterStateTopic: any;

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private formBuilder: UntypedFormBuilder,
    private modalService: NgbModal,


  ) { }

  open(content, type, modalDimension) {
    if (modalDimension === 'sm' && type === 'modal_mini') {
      this.modalService.open(content, { windowClass: 'modal-mini', size: 'sm', centered: true }).result.then((result) => {
        this.closeResult = `Closed with: ${result}`;
      }, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
    } else if (modalDimension === '' && type === 'Notification') {
      this.modalService.open(content, { windowClass: 'modal-danger', centered: true }).result.then((result) => {
        this.closeResult = `Closed with: ${result}`;
      }, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
    } else {
      this.modalService.open(content, { centered: true }).result.then((result) => {
        this.closeResult = `Closed with: ${result}`;
      }, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
    }
  }


  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }
  isRangeStart(date: NgbDate) {
    return this.model1 && this.model2 && date.equals(this.model1);
  }
  isRangeEnd(date: NgbDate) {
    return this.model1 && this.model2 && date.equals(this.model2);
  }
  isInRange(date: NgbDate) {
    return date.after(this.model1) && date.before(this.model2);
  }
  isActive(date: NgbDate) {
    return date.equals(this.model1) || date.equals(this.model2);
  }
  endDateChanged(date) {
    if (this.model1 && this.model2 && (this.model1.year > this.model2.year || this.model1.year === this.model2.year && this.model1.month > this.model2.month || this.model1.year === this.model2.year && this.model1.month === this.model2.month && this.model1.day > this.model2.day)) {
      this.model1 = this.model2;
    }
  }
  startDateChanged(date) {
    if (this.model1 && this.model2 && (this.model1.year > this.model2.year || this.model1.year === this.model2.year && this.model1.month > this.model2.month || this.model1.year === this.model2.year && this.model1.month === this.model2.month && this.model1.day > this.model2.day)) {
      this.model2 = this.model1;
    }
  }

  ngOnInit(): void {
    this.getMeterDetails();
    this.turnOnorOffForm = this.formBuilder.group({
      imei: ['', new Validators],
      status: ['', new Validators]
    });

    this.rechargeForm = this.formBuilder.group({
      imei: ['', new Validators],
      amount: ['', new Validators]
    });

    this.changeModeForm = this.formBuilder.group({
      imei: ['', new Validators],
      mode: ['', new Validators]
    });

    this.getBalanceForm = this.formBuilder.group({
      imei: ['', new Validators],
      mode: ['', new Validators]
    });


  }

  // convenience getter for easy access to form fields
  get f() { return this.turnOnorOffForm.controls; }
  get g() { return this.rechargeForm.controls; }
  get h() { return this.changeModeForm.controls; }
  get i() { return this.getBalanceForm.controls; }

  // Turn meter on and off
  powerOnOffMeter() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': '*/*',
      }),
    };
    // stop here if form is invalid
    if (this.turnOnorOffForm.invalid) {
      console.log("reached");
      return;
    }
    this.loading = true;
    this.http.post('http://62.12.119.206:8088/v1/meter/power', {
      imei: this.f.imei.value,
      status: this.f.status.value
    }, httpOptions)
      .subscribe(
        (res: any[]) => {
          // console.log(res, "response 1");
          if (this.f.status.value === "on") {
            this.toastr.success('Success', 'Meter turned on')
            this.meterStatus = true;
          } else {
            this.toastr.success('Success', 'Meter turned off')
            this.meterStatus = false;
          }
          // console.log(res, "response 2");
        }, error => {
          this.toastr.error();
          this.loading = false;
        });
  }

  // Recharge meter 
  rechargeMeter() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': '*/*',
      }),
    }
    // stop here if form is invalid
    if (this.rechargeForm.invalid) {
      console.log("reached recharge");
      return;
    }
    this.loading = true;
    this.http.post('http://62.12.119.206:8088/v1/meter/recharge', {
      imei: this.g.imei.value,
      amount: this.g.amount.value
    }, httpOptions)
      .subscribe(
        (res: any[]) => {
          this.rechargeRes = res;
          this.toastr.success('Successfully', 'Meter was recharged')
          // console.log(res, "response 1");
        }, error => {
          this.toastr.error();
        });
  }

  // change meter mode 
  changeMode() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': '*/*',
      }),
    };
    // stop here if form is invalid
    if (this.changeModeForm.invalid) {
      console.log("reached");
      return;
    }
    this.loading = true;
    this.http.post('http://62.12.119.206:8088/v1/meter/mode', {
      imei: this.h.imei.value,
      mode: this.h.mode.value
    }, httpOptions)
      .subscribe(
        (res: any[]) => {
          if (this.mode === "prepaid") {
            this.toastr.success('Success', 'Meter mode changed to Prepaid')
            this.meterStatus = true;
          }
          if (this.status === "postpaid") {
            this.toastr.success('Success', 'Meter mode changed to Postpaid')
            this.meterStatus = false;
          }
          console.log(res, "response 1");
        }, error => {
          this.toastr.error();
        });
  }

  // Get meter balance 
  getMeterBalance() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': '*/*',
      }),
    };
    // stop here if form is invalid
    if (this.getBalanceForm.invalid) {
      // console.log("reached");
      return;
    }
    this.loading = true;
    this.http.post('http://62.12.119.206:8088/v1/meter/mode', {
      imei: this.i.imei.value,
      mode: this.i.mode.value
    }, httpOptions)
      .subscribe(
        (res: any[]) => {
          if (this.mode === "prepaid") {
            this.toastr.success('Success', 'Meter balance fetched - Prepaid Mode')
            this.meterStatus = true;
          } else {
            this.toastr.success('Success', 'Meter balance fetched = Postpaid Mode')
            this.meterStatus = false;
          }
          // console.log(res, "response 1");
        }, error => {
          this.toastr.error();
        });
  }

  // get meter data
  // getMeterDetails() {
  //   this.dataLoading = true;
  //   this.subscription = timer(0, 1000).pipe(
  //     switchMap(() => this.http.get('http://62.12.119.206:8088/v1/meter/data'))
  //   ).subscribe(
  //     data => {
  //       this.meterData = data;
  //       // console.log(this.meterData.length, "meter details");

  //       let i: any;
  //       for (i = 0; i < this.meterData.length; i++) {
  //         var meterDetail = this.meterData[i];
  //         // console.log(meterDetail.data.version, "meter detail version");

  //         var obj2 = JSON.parse(meterDetail.data);
  //         console.log(obj2, "meter detail data");


  //       }
  //       // if (this.meterData.createdAt >= this.dateNow) {
  //       //   this.meterData = data;
  //       // }
  //       // var obj2 = JSON.parse(this.meterData.data);
  //       // const arr = Object.entries(data.;
  //       // console.log(this.meterData, "all meter details");

  //     }
  //   );
  // }

  getMeterDetails() {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': '*/*',
      }),
    };
    this.http.get('http://62.12.119.206:8088/v1/meter/data', {
    })
      .subscribe(
        (data: any) => {
          this.meterData = data;
          // console.log(data, "meter details");
          // this.meterData.map()
          // const arry = [1, 2, 3, 45, 6,].map((x) => x * 2);
          // console.log(arry, 'arry test');

          let state = "/topic/meter/state/861245057041047";
          // let topic = data.topic;
          var obj2 = JSON.parse(JSON.stringify(data));
          // var id = obj2.topic.indexOf(');
          console.log(obj2, "stringified");

          const stateTopicMeters = obj2.map(item => {
            if (item.topic === state) {
              return {
                ...item,
              };
            }
            return item;
          });
          console.log(stateTopicMeters, "topic by 1 imei");
          console.log(data, "new array");





          let i: any;
          for (i = 0; i < this.meterData.length; i++) {
            let meterDetail = this.meterData[i];

            let meterTopic = meterDetail.topic;
            // console.log(meterTopic, "sorted array");



            // const result = meterDetail.filter(p => p.topic.includes('/topic/meter/state/'));
            // console.log(result, "results");

            // this.stateTopic = meterTopic.substring(0, 18);
            // console.log(meterTopic, "all meter Topics");

            // this.stateTopic = "/topic/meter/state/"
            // this.meterStateTopic = meterTopic.match(this.stateTopic)
            // console.log(this.meterStateTopic, "filterd using state topic");
            //     try {
            //   JSON.parse(this.meterStateTopic.data);
            // }
            // catch (error) {
            //   console.log('Error parsing JSON:', error, data);
            // }




            //  "topic": "/topic/meter/state/861245057074816",
            // var obj2 = JSON.parse(this.meterStateTopic.data);

            // console.log(obj2, "meter detail data");


          }
        });
  }

  // ngOnDestroy() {
  //   this.subscription.unsubscribe()
  // }
}
