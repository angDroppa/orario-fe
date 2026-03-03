import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { User } from '../../entities/user.entity';
import { Router } from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-nav-user',
   imports: [
    NgbDropdownModule // ✅ IMPORTA IL MODULO
  ],
  templateUrl: './nav-user.component.html',
  styleUrl: './nav-user.component.css'
})
export class NavUserComponent {
  protected router = inject(Router);
   auth = inject(AuthService);
  @Input()
  user!: User;

  @Output()
  logout = new EventEmitter<void>();

  onLogout() {
    this.logout.emit();
    this.router.navigate(['/login']);
  }
}
