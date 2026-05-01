import { Routes } from '@angular/router';
import { UserSidebarComponent } from '../user-sidebar/user-sidebar.component';
import { UserDashboardComponent } from '../user-dashboard/user-dashboard.component';
import { WorkerComponent } from '../worker/worker.component';
import { MachineComponent } from '../machine/machine.component';

export const USER_ROUTES: Routes = [
  {
    path: '',
    component: UserSidebarComponent,
    children: [
      { path: 'dashboard', component: UserDashboardComponent },
      { path: 'workers', component: WorkerComponent },
      { path: 'machines', component: MachineComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
