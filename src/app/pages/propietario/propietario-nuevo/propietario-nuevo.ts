import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';import { CarService } from '../../../services/car.service';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../../components/navbar/navbar';
import { Car } from '../../../models/car.model';

interface CarForm {
  brand: string;
  model: string;
  year: number;
  price: number;
  category: Car['category'] | '';
  transmission: Car['transmission'] | '';
  seats: number;
  image: string;
  description: string;
  features: string;
}

@Component({
  selector: 'app-propietario-nuevo',
  imports: [FormsModule, NavbarComponent, RouterLink],
  templateUrl: './nuevo.html',
})
export class PropietarioNuevoComponent {
  carService = inject(CarService);
  auth = inject(AuthService);

  readonly OWNER_ID = 1;

  form: CarForm = this.emptyForm();
  formError = signal('');
  publishSuccess = signal(false);

  parsedFeatures = () =>
    this.form.features
      ? this.form.features.split(',').map((f) => f.trim()).filter(Boolean)
      : [];

  publishCar(): void {
    this.formError.set('');

    if (!this.form.brand.trim() || !this.form.model.trim()) {
      this.formError.set('La marca y el modelo son obligatorios.');
      return;
    }
    if (!this.form.year || this.form.year < 2000) {
      this.formError.set('Ingresa un año válido (2000 o posterior).');
      return;
    }
    if (!this.form.price || this.form.price <= 0) {
      this.formError.set('El precio debe ser mayor a 0.');
      return;
    }
    if (!this.form.category) {
      this.formError.set('Selecciona una categoría.');
      return;
    }
    if (!this.form.transmission) {
      this.formError.set('Selecciona el tipo de transmisión.');
      return;
    }
    if (!this.form.description.trim()) {
      this.formError.set('La descripción es obligatoria.');
      return;
    }

    this.carService.addCar({
      brand: this.form.brand.trim(),
      model: this.form.model.trim(),
      year: this.form.year,
      price: this.form.price,
      category: this.form.category as Car['category'],
      transmission: this.form.transmission as Car['transmission'],
      seats: this.form.seats || 5,
      image: this.form.image || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
      description: this.form.description.trim(),
      ownerId: this.OWNER_ID,
      available: true,
      rating: 0,
      reviews: 0,
      features: this.parsedFeatures(),
    });

    this.publishSuccess.set(true);
  }

  resetForm(): void {
    this.form = this.emptyForm();
    this.publishSuccess.set(false);
    this.formError.set('');
  }

  private emptyForm(): CarForm {
    return {
      brand: '',
      model: '',
      year: 2024,
      price: 0,
      category: '',
      transmission: '',
      seats: 5,
      image: '',
      description: '',
      features: '',
    };
  }
}
