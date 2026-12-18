// import { Routes } from '@angular/router';
// import { Employees } from './employees/employees';
// import { EmployeeList } from './employee-list/employee-list';
// import { AddEmployee } from './add-employee/add-employee';
// import { EmployeeReports } from './employee-reports/employee-reports';

// export const routes: Routes = [

//   {
//     path: 'employees',
//     component: Employees,

//     children: [
//       { path: 'list', component: EmployeeList },
//       { path: 'add', component: AddEmployee },
//       { path: 'reports', component: EmployeeReports },
//       { path: '', redirectTo: 'list', pathMatch: 'full' }
//     ]
//   },

//   { path: '', redirectTo: 'employees', pathMatch: 'full' }

// ];

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { reportsResolver } from './reports-resolver';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'login', component: Login },

  {
    path: 'payroll',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',

    loadComponent: () =>
      import('./reports/reports').then(m => m.Reports),

    resolve: {
      reportData: reportsResolver // route resolver
    }
  }

];
