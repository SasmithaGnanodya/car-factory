export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Manual' | 'Automatic';
  bodyType: 'SUV' | 'Sedan' | 'Hatchback' | 'Coupe' | 'Convertible' | 'Van';
  color: string;
  description: string;
  images: string[];
  featured: boolean;
  createdAt: string;
}

export interface Booking {
  id: string;
  userId?: string;
  customerName: string;
  email: string;
  phone: string;
  vehicleReg: string;
  serviceType: 'Full Service' | 'Interim Service' | 'MOT' | 'Repair' | 'Maintenance';
  preferredDate: string;
  message?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface Inquiry {
  id: string;
  type: 'General' | 'Financing' | 'Transport' | 'Vehicle';
  name: string;
  email: string;
  phone: string;
  message: string;
  vehicleId?: string;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  role: 'user' | 'admin';
  createdAt: string;
}
