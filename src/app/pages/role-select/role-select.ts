import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../models/car.model';

@Component({
  selector: 'app-role-select',
  standalone: true,
  templateUrl: './role.html',
})
export class RoleSelectComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  selectRole(role: UserRole): void {
    this.auth.setRole(role);
    if (role === 'cliente') {
      this.router.navigate(['/cliente']);
    } else {
      this.router.navigate(['/propietario']);
    }
  }
}
