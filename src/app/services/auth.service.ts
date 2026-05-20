import { Injectable, signal } from '@angular/core';
import { UserRole } from '../models/car.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly ROLE_KEY = 'car_rental_role';

  role = signal<UserRole>(this.loadRole());

  private loadRole(): UserRole {
    const stored = localStorage.getItem(this.ROLE_KEY);
    if (stored === 'cliente' || stored === 'propietario') return stored;
    return null;
  }

  setRole(role: UserRole): void {
    this.role.set(role);
    if (role) {
      localStorage.setItem(this.ROLE_KEY, role);
    } else {
      localStorage.removeItem(this.ROLE_KEY);
    }
  }

  clearRole(): void {
    this.setRole(null);
  }

  isAuthenticated(): boolean {
    return this.role() !== null;
  }
}
