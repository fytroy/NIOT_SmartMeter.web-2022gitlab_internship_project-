import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './Auth/login/login.component';
import { RegisterComponent } from './Auth/register/register.component';
import { DashboardComponent } from './Routes/dashboard/dashboard.component';
import { HomeComponent } from './Routes/home/home.component';
import { GasMeterComponent } from './Routes/Meters/gas-meter/gas-meter.component';
import { PowerMeterComponent } from './Routes/Meters/power-meter/power-meter.component';
import { WaterMeterComponent } from './Routes/Meters/water-meter/water-meter.component';
// import { GasMeterComponent } from './Routes/meters/gas-meter/gas-meter.component';
// import { PowerMeterComponent } from './Routes/meters/power-meter/power-meter.component';
// import { WaterMeterComponent } from './Routes/meters/water-meter/water-meter.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  // {
  //   path: 'login',
  //   component: LoginComponent
  // },
  // {
  //   path: 'register',
  //   component: RegisterComponent
  // },
  // {
  //   path: 'dashboard',
  //   component: DashboardComponent
  // },
  {
    path: 'meter/power',
    component: PowerMeterComponent
  },
  {
    path: 'meter/gas',
    component: GasMeterComponent
  },
  {
    path: 'meter/water',
    component: WaterMeterComponent
  },

  { path: '', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
