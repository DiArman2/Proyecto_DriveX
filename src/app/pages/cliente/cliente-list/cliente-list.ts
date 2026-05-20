import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarService } from '../../../services/car.service';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../../components/navbar/navbar';
import { CarCardComponent } from '../../../components/car-card/car-card';
import { Car } from '../../../models/car.model';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [FormsModule, NavbarComponent, CarCardComponent],
  templateUrl:'./cliente.html',
})
export class ClienteListComponent {
  carService = inject(CarService);
  auth = inject(AuthService);
  private router = inject(Router);

  searchQuery = '';
  selectedCategory = '';
  selectedTransmission = '';
  onlyAvailable = signal(false);

  filteredCars = signal<Car[]>(this.carService.cars());

  hasActiveFilters = computed(() =>
    !!this.searchQuery || !!this.selectedCategory || !!this.selectedTransmission || this.onlyAvailable()
  );

  applyFilters(): void {
    let results = this.carService.filterCars(
      this.searchQuery,
      this.selectedCategory,
      this.selectedTransmission
    );
    if (this.onlyAvailable()) {
      results = results.filter((c) => c.available);
    }
    this.filteredCars.set(results);
  }

  toggleAvailable(): void {
    this.onlyAvailable.update((v) => !v);
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.selectedTransmission = '';
    this.onlyAvailable.set(false);
    this.filteredCars.set(this.carService.cars());
  }

  goToDetail(car: Car): void {
    this.router.navigate(['/cliente', car.id]);
  }
}
