export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number | string;
  weight: number | string;
  gender: string;
  color: string;
  health: 'Healthy' | 'Sick' | 'Recovering' | 'Critical' | 'Check Due';
  diet: string;
  environment: string;
  activity: 'High' | 'Medium' | 'Low';
  vaccinated: boolean;
  travelTime: number;
  microchip: string;
  ownerId: string;
  bc?: string;
}

export interface Shipment {
  id: string;
  petId: string;
  from: string;
  to: string;
  type: string;
  status: 'Pending' | 'In Transit' | 'Arrived' | 'Delayed';
  bc: string;
  notes?: string;
  ownerId: string;
}

export interface LogisticsNode {
  id: string;
  shipmentId: string;
  location: string;
  time: string;
  status: string;
  conditionScore: number;
  temperature: number;
  stressLevel: number;
  data?: any;
  bc: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
