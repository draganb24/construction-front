import { Component } from '@angular/core';
import { UserRoles } from '../user/login/enums/user-roles.enum';
import { OverburdenReportComponent } from '../report/overburden-report/overburden-report.component';
import { UserDashboardComponent } from '../user-dashboard/user-dashboard.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    OverburdenReportComponent,
    UserDashboardComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {

  isAdmin: boolean = localStorage.getItem('role') === UserRoles.ADMIN;
}
