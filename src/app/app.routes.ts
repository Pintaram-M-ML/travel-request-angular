import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard.component';
import { EmployeeDashboardComponent } from './components/employee-dashboard.component';
import { ManagerDashboardComponent } from './components/manager-dashboard.component';
import { AdminDashboardComponent } from './components/admin-dashboard.component';
import { FinanceDashboardComponent } from './components/finance-dashboard.component';
import { TravelRequestFormComponent } from './components/travel-request-form.component';
import { TravelRequestWizardComponent } from './components/travel-request-wizard.component';
import { TravelRequestDetailsComponent } from './components/travel-request-details.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'employee',
    component: EmployeeDashboardComponent
  },
  {
    path: 'manager',
    component: ManagerDashboardComponent
  },
  {
    path: 'admin',
    component: AdminDashboardComponent
  },
  {
    path: 'finance',
    component: FinanceDashboardComponent
  },
  {
    path: 'travel-request',
    children: [
      {
        path: 'new',
        component: TravelRequestWizardComponent
      },
      {
        path: 'form',
        component: TravelRequestFormComponent
      },
      {
        path: ':id',
        component: TravelRequestDetailsComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
