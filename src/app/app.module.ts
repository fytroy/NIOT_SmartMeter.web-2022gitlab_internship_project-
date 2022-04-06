import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { HomeComponent } from './Routes/home/home.component';
import { NavbarComponent } from './Shared/navbar/navbar.component';
import { FooterComponent } from './Shared/footer/footer.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { LoginComponent } from './Auth/login/login.component';
import { RegisterComponent } from './Auth/register/register.component';
import { ResetPasswordComponent } from './Auth/reset-password/reset-password.component';
import { DashboardComponent } from './Routes/dashboard/dashboard.component';

// // Mqtt 
// import { IMqttServiceOptions, MqttModule } from 'ngx-mqtt';
import { environment as env } from 'src/environments/environment';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { PowerMeterComponent } from './Routes/Meters/power-meter/power-meter.component';
import { GasMeterComponent } from './Routes/Meters/gas-meter/gas-meter.component';
import { WaterMeterComponent } from './Routes/Meters/water-meter/water-meter.component';
import { YoutubeComponent } from './Shared/youtube/youtube.component';
import { YouTubePlayerModule } from '@angular/youtube-player';





// const MQTT_SERVICE_OPTIONS: IMqttServiceOptions = {
//   // hostname: env.mqtt.server,
//   // port: env.mqtt.port,
//   // protocol: (env.mqtt.protocol === "wss") ? "wss" : "ws",
//   path: '',
// };


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavbarComponent,
    FooterComponent,
    LoginComponent,
    RegisterComponent,
    ResetPasswordComponent,
    DashboardComponent,
    PowerMeterComponent,
    GasMeterComponent,
    WaterMeterComponent,
    YoutubeComponent
    

   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    CommonModule,
    BrowserAnimationsModule,
    YouTubePlayerModule,
    ToastrModule.forRoot({
      timeOut: 10000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    // MqttModule.forRoot(MQTT_SERVICE_OPTIONS)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
