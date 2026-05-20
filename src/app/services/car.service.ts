import { Injectable, signal, computed } from '@angular/core';
import { Car, Reservation } from '../models/car.model';

const MOCK_CARS: Car[] = [
  {
    id: 1,
    brand: 'BMW',
    model: 'Serie 3',
    year: 2023,
    price: 120,
    category: 'sedan',
    transmission: 'automatico',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    description: 'Sedán de lujo con tecnología de punta, interior premium y conducción deportiva. Ideal para viajes de negocios o escapadas de fin de semana.',
    ownerId: 1,
    available: true,
    rating: 4.9,
    reviews: 128,
    features: ['GPS', 'Bluetooth', 'Cámara trasera', 'Asientos calefactados', 'Techo solar'],
  },
  {
    id: 2,
    brand: 'Tesla',
    model: 'Model 3',
    year: 2024,
    price: 150,
    category: 'electrico',
    transmission: 'automatico',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
    description: 'Vehículo 100% eléctrico con autopilot, pantalla táctil de 15" y autonomía de 560 km. La experiencia de conducción del futuro.',
    ownerId: 1,
    available: true,
    rating: 4.8,
    reviews: 95,
    features: ['Autopilot', 'Carga rápida', 'Pantalla 15"', 'Over-the-air updates', 'Cero emisiones'],
  },
  {
    id: 3,
    brand: 'Porsche',
    model: '911 Carrera',
    year: 2023,
    price: 280,
    category: 'deportivo',
    transmission: 'automatico',
    seats: 2,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    description: 'Icónico deportivo alemán con 385 CV, 0-100 en 4.2 segundos. Una experiencia de conducción incomparable para los amantes del automovilismo.',
    ownerId: 2,
    available: true,
    rating: 5.0,
    reviews: 47,
    features: ['Sport Chrono', 'PASM', 'Bose Audio', 'Sport Exhaust', 'Launch Control'],
  },
  {
    id: 4,
    brand: 'Toyota',
    model: 'Land Cruiser',
    year: 2023,
    price: 180,
    category: 'suv',
    transmission: 'automatico',
    seats: 7,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
    description: 'SUV todoterreno de máxima capacidad, perfecto para aventuras off-road o viajes familiares largos con total comodidad y seguridad.',
    ownerId: 2,
    available: true,
    rating: 4.7,
    reviews: 203,
    features: ['4x4', 'GPS', '7 asientos', 'Techo panorámico', 'Apple CarPlay'],
  },
  {
    id: 5,
    brand: 'Ford',
    model: 'Mustang GT',
    year: 2022,
    price: 200,
    category: 'deportivo',
    transmission: 'manual',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
    description: 'El muscle car americano por excelencia. Motor V8 de 5.0L con 450 CV, sonido inconfundible y estilo que no pasa desapercibido.',
    ownerId: 1,
    available: false,
    rating: 4.6,
    reviews: 76,
    features: ['V8 5.0L', 'Launch Control', 'Brembo Brakes', 'MagneRide', 'Track Apps'],
  },
  {
    id: 6,
    brand: 'Mercedes-Benz',
    model: 'GLE 450',
    year: 2024,
    price: 220,
    category: 'suv',
    transmission: 'automatico',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    description: 'SUV premium con el lujo característico de Mercedes. Suspensión neumática, MBUX con IA y acabados de primera clase.',
    ownerId: 2,
    available: true,
    rating: 4.9,
    reviews: 112,
    features: ['MBUX', 'Suspensión neumática', 'Burmester Audio', 'Asistente de conducción', 'Carga inalámbrica'],
  },
  {
    id: 7,
    brand: 'Chevrolet',
    model: 'Silverado',
    year: 2023,
    price: 140,
    category: 'pickup',
    transmission: 'automatico',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    description: 'Pickup robusta y versátil con capacidad de carga de 1 tonelada. Perfecta para trabajo pesado o aventuras al aire libre.',
    ownerId: 1,
    available: true,
    rating: 4.5,
    reviews: 89,
    features: ['Tracción 4x4', 'Caja de carga', 'Remolque 4500kg', 'Android Auto', 'Cámara 360°'],
  },
  {
    id: 8,
    brand: 'Audi',
    model: 'A6',
    year: 2023,
    price: 160,
    category: 'sedan',
    transmission: 'automatico',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    description: 'Sedán ejecutivo con diseño vanguardista, cabina virtual y tecnología quattro. Elegancia y rendimiento en perfecta armonía.',
    ownerId: 2,
    available: true,
    rating: 4.8,
    reviews: 134,
    features: ['Quattro AWD', 'Virtual Cockpit', 'Matrix LED', 'Bang & Olufsen', 'Parking Plus'],
  },
];

const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 1,
    carId: 5,
    clientName: 'Carlos Mendoza',
    startDate: '2025-05-20',
    endDate: '2025-05-23',
    totalPrice: 600,
    status: 'confirmada',
  },
];

@Injectable({ providedIn: 'root' })
export class CarService {
  private carsSignal = signal<Car[]>(MOCK_CARS);
  private reservationsSignal = signal<Reservation[]>(MOCK_RESERVATIONS);

  readonly cars = this.carsSignal.asReadonly();
  readonly reservations = this.reservationsSignal.asReadonly();

  readonly availableCars = computed(() =>
    this.carsSignal().filter((c) => c.available)
  );

  getCarById(id: number): Car | undefined {
    return this.carsSignal().find((c) => c.id === id);
  }

  getCarsByOwner(ownerId: number): Car[] {
    return this.carsSignal().filter((c) => c.ownerId === ownerId);
  }

  addCar(car: Omit<Car, 'id'>): Car {
    const newCar: Car = { ...car, id: Date.now() };
    this.carsSignal.update((cars) => [...cars, newCar]);
    return newCar;
  }

  updateCar(id: number, updates: Partial<Car>): void {
    this.carsSignal.update((cars) =>
      cars.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }

  deleteCar(id: number): void {
    this.carsSignal.update((cars) => cars.filter((c) => c.id !== id));
  }

  addReservation(reservation: Omit<Reservation, 'id'>): Reservation {
    const newRes: Reservation = { ...reservation, id: Date.now() };
    this.reservationsSignal.update((res) => [...res, newRes]);
    this.updateCar(reservation.carId, { available: false });
    return newRes;
  }

  getReservationsByCar(carId: number): Reservation[] {
    return this.reservationsSignal().filter((r) => r.carId === carId);
  }

  filterCars(query: string, category: string, transmission: string): Car[] {
    return this.carsSignal().filter((car) => {
      const matchesQuery =
        !query ||
        `${car.brand} ${car.model}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = !category || car.category === category;
      const matchesTransmission =
        !transmission || car.transmission === transmission;
      return matchesQuery && matchesCategory && matchesTransmission;
    });
  }
}
