import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'authentication',
        pathMatch: 'full'
    },

    {
        path: 'dashboard',
        // canActivateChild: [PermissionGuard],
        loadChildren: () => import("./dashboard/dashboard.module").then(c => c.DashboardModule)
    },
    {
        path: 'authentication',
        loadChildren: () => import("./public/authentication/authentication.module").then(c => c.AuthenticationModule)
    },
];
