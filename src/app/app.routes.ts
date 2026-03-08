import { Routes } from '@angular/router';
import { authGuard } from './utils/auth.guard';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { PageContainer } from './pages/page-container/page-container';
import { PermessoDetailPage } from './pages/permesso-detail.page/permesso-detail.page';

export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: PageContainer,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                component: Home,
            },
            {
                path: ':id',
                component: PermessoDetailPage,
            },
          
        ]
    },
];
