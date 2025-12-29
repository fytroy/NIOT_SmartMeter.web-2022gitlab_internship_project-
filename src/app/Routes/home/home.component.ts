import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ModalDismissReasons, NgbDate, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  // styles: [`
  //   /deep/ .img-fluid {
      
  //       width: 100%;
  //       height: 100%;
  //      }
  // `]
})
export class HomeComponent implements OnInit {


  fromDate: NgbDate;
  toDate: NgbDate;
  hoveredDate: NgbDate;
  closeResult: string;
  model1: NgbDate;
  model2: NgbDate;



  focus2;
  focus3;
  focus4;

 
  focus: any;
  focus1: any;
  focus5;
  // Forms 

  enrollForm: UntypedFormGroup;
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

    this.enrollForm = this.formBuilder.group({
      email: ['', new Validators],
    
    });
  }

  // convenience getter for easy access to form fields
  get f() { return this.enrollForm.controls; }

  // Turn meter on and off
  enrollSubmit() {
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     'Content-Type': 'application/json',
    //     'Accept': '*/*',
    //   }),
    // };
    // stop here if form is invalid
    if (this.enrollForm.invalid) {
      console.log("reached");
      return;
    }
    this.loading = true;
    // this.http.post('http://62.12.119.206:8088/v1/meter/power', {
    //   imei: this.f.imei.value,
    //   status: this.f.status.value
    // }, httpOptions)
    //   .subscribe(
    //     (res: any[]) => {
    //       // console.log(res, "response 1");
    //       if (this.f.status.value === "on") {
    //         this.toastr.success('Success', 'Meter turned on')
    //         this.meterStatus = true;
    //       } else {
    //         this.toastr.success('Success', 'Meter turned off')
    //         this.meterStatus = false;
    //       }
    //       // console.log(res, "response 2");
    //     }, error => {
    //       this.toastr.error();
    //       this.loading = false;
    //     });
  }

}
