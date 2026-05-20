import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarService } from '../../../services/car.service';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../../components/navbar/navbar';
import { Car } from '../../../models/car.model';

@Component({
  selector: 'app-propietario-dashboard',
  imports: [NavbarComponent, RouterLink],
  templateUrl: './dashboard.html',
})
export class PropietarioDashboardComponent {
  carService = inject(CarService);
  auth = inject(AuthService);

  // Owner ID fijo para demo
  readonly OWNER_ID = 1;

  myCars = signal<Car[]>(this.carService.getCarsByOwner(this.OWNER_ID));

  availableCount = () => this.myCars().filter((c) => c.available).length;
  rentedCount = () => this.myCars().filter((c) => !c.available).length;
  estimatedRevenue = () =>
    this.myCars()
      .filter((c) => c.available)
      .reduce((sum, c) => sum + c.price, 0);

  toggleAvailability(car: Car): void {
    this.carService.updateCar(car.id, { available: !car.available });
    this.refreshCars();
  }

  deleteCar(car: Car): void {
    this.carService.deleteCar(car.id);
    this.refreshCars();
  }

  private refreshCars(): void {
    this.myCars.set(this.carService.getCarsByOwner(this.OWNER_ID));
  }
}
