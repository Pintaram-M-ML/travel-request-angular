import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './ui/button.component';
import { BadgeComponent } from './ui/badge.component';
import { TravelRequest, mockTravelRequests } from './mock-data';
import { EmployeeDashboardComponent } from './employee-dashboard.component';
import { ManagerDashboardComponent } from './manager-dashboard.component';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { FinanceDashboardComponent } from './finance-dashboard.component';
import { TravelRequestWizardComponent } from './travel-request-wizard.component';

type UserRole = 'employee' | 'manager' | 'admin' | 'finance';

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar?: string;
}

const mockUsers: Record<UserRole, MockUser> = {
  employee: {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'employee',
    department: 'Marketing'
  },
  manager: {
    id: 'mgr_001',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    role: 'manager',
    department: 'Engineering'
  },
  admin: {
    id: 'adm_001',
    name: 'Jessica Rodriguez',
    email: 'jessica.rodriguez@company.com',
    role: 'admin',
    department: 'Travel Management'
  },
  finance: {
    id: 'fin_001',
    name: 'David Kumar',
    email: 'david.kumar@company.com',
    role: 'finance',
    department: 'Finance'
  }
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    BadgeComponent,
    EmployeeDashboardComponent,
    ManagerDashboardComponent,
    AdminDashboardComponent,
    FinanceDashboardComponent,
    TravelRequestWizardComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  mockUsers = mockUsers;
  currentUser: MockUser = mockUsers.employee;
  showNewRequest = false;

  switchRole(role: UserRole) {
    this.currentUser = this.mockUsers[role];
  }

  getRoleBadgeColor(role: UserRole): string {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'manager':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'finance':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }

  getRoleDisplayName(role: UserRole): string {
    switch (role) {
      case 'admin':
        return 'Admin/FM';
      case 'manager':
        return 'Manager';
      case 'finance':
        return 'Finance';
      default:
        return 'Employee';
    }
  }

  getQuickStats() {
    const user = this.currentUser;
    const requests = mockTravelRequests;

    switch (user.role) {
      case 'manager':
        return {
          primary: requests.filter((req: TravelRequest) => req.status === 'pending').length,
          primaryLabel: 'Pending Approval'
        };
      case 'admin':
        return {
          primary: requests.filter((req: TravelRequest) => req.status === 'manager-approved').length,
          primaryLabel: 'Ready for Booking'
        };
      case 'finance':
        return {
          primary: requests.filter((req: TravelRequest) => req.travelType === 'international').length,
          primaryLabel: 'International Requests'
        };
      default:
        const userRequests = requests.filter((req: TravelRequest) =>
          req.employeeName.toLowerCase().includes(user.name.toLowerCase())
        );
        return {
          primary: userRequests.length,
          primaryLabel: 'My Requests'
        };
    }
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('');
  }

  get roles(): UserRole[] {
    return ['employee', 'manager', 'admin', 'finance'];
  }
}

