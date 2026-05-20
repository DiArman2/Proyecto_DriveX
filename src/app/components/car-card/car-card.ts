import { Component, input, output } from '@angular/core';
import { Car } from '../../models/car.model';

@Component({
  selector: 'app-car-card',
  templateUrl: './car-card.html',
})
export class CarCardComponent {
  car = input.required<Car>();
  cardClick = output<Car>();
}
