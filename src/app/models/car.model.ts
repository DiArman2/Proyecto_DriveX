export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number; // por día
  category: 'sedan' | 'suv' | 'deportivo' | 'pickup' | 'electrico';
  transmission: 'manual' | 'automatico';
  seats: number;
  image: string;
  description: string;
  ownerId: number;
  available: boolean;
  rating: number;
  reviews: number;
  features: string[];
}

export interface Reservation {
  id: number;
  carId: number;
  clientName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pendiente' | 'confirmada' | 'cancelada';
}

export type UserRole = 'cliente' | 'propietario' | null;
