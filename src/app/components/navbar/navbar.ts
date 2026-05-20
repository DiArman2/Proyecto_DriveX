import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
})
export class NavbarComponent {
  role = input.required<string | null>();

  private auth = inject(AuthService);
  private router = inject(Router);

  logout(): void {
    this.auth.clearRole();
    this.router.navigate(['/']);
  }
}
