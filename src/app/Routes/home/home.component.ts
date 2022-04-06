import { Component, OnInit } from '@angular/core';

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
  focus: any;
  focus1: any;

  constructor() { }

  ngOnInit(): void {
  }

}
