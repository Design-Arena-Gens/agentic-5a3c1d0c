export interface Car {
  id: string;
  name: string;
  make: string;
  model: string;
  year: number;
  bodyStyle: string;
  price: number;
  mileage: number;
  transmission: "Automatic" | "Manual";
  fuelType: "Gasoline" | "Diesel" | "Electric" | "Hybrid";
  drivetrain: "FWD" | "RWD" | "AWD" | "4WD";
  image: string;
  location: string;
  featured?: boolean;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  icon: string;
}
