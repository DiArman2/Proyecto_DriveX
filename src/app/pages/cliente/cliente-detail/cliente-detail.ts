import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarService } from '../../../services/car.service';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../../components/navbar/navbar';
import { Car } from '../../../models/car.model';

@Component({
  selector: 'app-cliente-detail',
  standalone: true,
  imports: [FormsModule, NavbarComponent],
  templateUrl: './detail.html',
})
export class ClienteDetailComponent implements OnInit {
  carService = inject(CarService);
  auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  car = signal<Car | undefined>(undefined);
  clientName = '';
  startDate = '';
  endDate = '';
  reservationSuccess = signal(false);
  formError = signal('');

  today = new Date().toISOString().split('T')[0];

  totalDays = computed(() => {
    if (!this.startDate || !this.endDate) return 0;
    const start = new Date(this.startDate);
    const end = new Date(this.endDate);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  });

  totalPrice = computed(() => {
    const c = this.car();
    if (!c) return 0;
    return this.totalDays() * c.price;
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.car.set(this.carService.getCarById(id));
  }

  makeReservation(): void {
    this.formError.set('');
    if (!this.clientName.trim()) {
      this.formError.set('Por favor ingresa tu nombre.');
      return;
    }
    if (!this.startDate || !this.endDate) {
      this.formError.set('Por favor selecciona las fechas.');
      return;
    }
    if (this.totalDays() <= 0) {
      this.formError.set('La fecha de fin debe ser posterior a la de inicio.');
      return;
    }
    const c = this.car();
    if (!c) return;

    this.carService.addReservation({
      carId: c.id,
      clientName: this.clientName,
      startDate: this.startDate,
      endDate: this.endDate,
      totalPrice: this.totalPrice(),
      status: 'confirmada',
    });

    this.car.set(this.carService.getCarById(c.id));
    this.reservationSuccess.set(true);
  }

  goBack(): void {
    this.router.navigate(['/cliente']);
  }
}
