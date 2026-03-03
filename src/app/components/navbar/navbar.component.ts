import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { NavUserComponent } from '../nav-user/nav-user.component';
import { Observable } from 'rxjs';
import { User } from '../../entities/user.entity';
import { IfAuthenticatedDirective } from '../../utils/if-authenticated.directive';


@Component({
  selector: 'app-navbar',
  imports: [
    IfAuthenticatedDirective,
    RouterModule,
    NgIf,
    AsyncPipe,
    NavUserComponent,

],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  protected authSrv = inject(AuthService);

   // ✅ Tipizzazione esplicita
  currentUser$: Observable<User | null> = this.authSrv.currentUser$;
  // currentUser$ = this.authSrv.currentUser$;

   ngOnInit() {
    // Leggi l'utente da localStorage (se c'è)
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
      const user = JSON.parse(userJson);
      this.authSrv['_currentUser$'].next(user); // aggiorna il ReplaySubject
    }
  }

  logout() {
    this.authSrv.logout();
  }
}
