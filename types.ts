
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  condition: string;
  room: string;
  status: 'Stable' | 'Critical' | 'Discharging' | 'Under Observation';
  lastVisit: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  department: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface Stat {
  label: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
