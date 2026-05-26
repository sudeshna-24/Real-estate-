import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { HomeComponent }  from './pages/home/home';
import { AuthGuard }      from './services/auth.guard';

export const routes: Routes = [
  { path: '',      redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home',  component: HomeComponent, canActivate: [AuthGuard] },
  { path: '**',    redirectTo: 'login' }
];