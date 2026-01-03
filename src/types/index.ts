// Type definitions for the Hiend Road Bike Simulator

export interface Frame {
  id: string;
  brand: string;
  model: string;
  team: string;
  sizes: string[];
  colors: FrameColor[];
  weight: number; // grams
  price: number; // JPY
  brakeType: 'disc' | 'rim' | 'both';
  year: number;
  imageUrl?: string;
}

export interface FrameColor {
  id: string;
  name: string;
  nameJa: string;
  hex: string;
}

export interface Groupset {
  id: string;
  brand: 'Shimano' | 'SRAM' | 'Campagnolo';
  model: string;
  speeds: number;
  shifting: 'electronic' | 'mechanical';
  weight: number; // grams (complete groupset)
  price: number; // JPY
  crankLengths: number[];
  chainrings: string[];
  cassettes: string[];
  hasPowerMeter: boolean;
  powerMeterPrice?: number;
}

export interface Wheel {
  id: string;
  brand: string;
  model: string;
  rimDepth: number; // mm
  weight: number; // grams (pair)
  price: number; // JPY
  brakeType: 'disc' | 'rim';
  tubeless: boolean;
  material: 'carbon' | 'aluminum';
}

export interface Handlebar {
  id: string;
  brand: string;
  model: string;
  type: 'integrated' | 'separate';
  width: number[]; // mm options
  weight: number; // grams
  price: number; // JPY
  material: 'carbon' | 'aluminum';
}

export interface Saddle {
  id: string;
  brand: string;
  model: string;
  width: number[]; // mm options
  weight: number; // grams
  price: number; // JPY
  rails: 'carbon' | 'titanium' | 'steel';
}

export interface Seatpost {
  id: string;
  brand: string;
  model: string;
  setback: number; // mm
  weight: number; // grams
  price: number; // JPY
  material: 'carbon' | 'aluminum';
}

export interface Tire {
  id: string;
  brand: string;
  model: string;
  width: number; // mm
  weight: number; // grams (per tire)
  price: number; // JPY (per tire)
  tubeless: boolean;
  type: 'clincher' | 'tubeless' | 'tubular';
}

export interface BarTape {
  id: string;
  brand: string;
  model: string;
  color: string;
  weight: number; // grams
  price: number; // JPY
}

// Selected configuration
export interface BikeConfiguration {
  frame: Frame | null;
  frameSize: string | null;
  frameColor: FrameColor | null;
  groupset: Groupset | null;
  crankLength: number | null;
  chainring: string | null;
  cassette: string | null;
  withPowerMeter: boolean;
  wheels: Wheel | null;
  handlebar: Handlebar | null;
  handlebarWidth: number | null;
  saddle: Saddle | null;
  saddleWidth: number | null;
  seatpost: Seatpost | null;
  tires: Tire | null;
  barTape: BarTape | null;
}

export interface PriceSummary {
  frame: number;
  groupset: number;
  powerMeter: number;
  wheels: number;
  handlebar: number;
  saddle: number;
  seatpost: number;
  tires: number;
  barTape: number;
  total: number;
  totalWithTax: number;
}

export interface WeightSummary {
  frame: number;
  groupset: number;
  wheels: number;
  handlebar: number;
  saddle: number;
  seatpost: number;
  tires: number;
  barTape: number;
  total: number;
  uciCompliant: boolean; // UCI minimum 6.8kg = 6800g
}
