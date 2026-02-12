
import React from 'react';
import { 
  Users, 
  Calendar, 
  Activity, 
  Clock, 
  UserPlus, 
  CreditCard,
  Building2,
  Stethoscope
} from 'lucide-react';
import { Patient, Appointment } from './types';

export const MOCK_PATIENTS: Patient[] = [
  { id: '1', name: 'John Doe', age: 45, gender: 'Male', bloodGroup: 'O+', condition: 'Post-Op Recovery', room: '302-A', status: 'Stable', lastVisit: '2023-11-20' },
  { id: '2', name: 'Sarah Miller', age: 29, gender: 'Female', bloodGroup: 'A-', condition: 'Severe Migraine', room: '105-B', status: 'Under Observation', lastVisit: '2023-11-22' },
  { id: '3', name: 'Robert Wilson', age: 72, gender: 'Male', bloodGroup: 'B+', condition: 'Cardiac Care', room: 'ICU-04', status: 'Critical', lastVisit: '2023-11-21' },
  { id: '4', name: 'Emily Davis', age: 34, gender: 'Female', bloodGroup: 'AB+', condition: 'Maternity', room: '204-C', status: 'Discharging', lastVisit: '2023-11-23' },
  { id: '5', name: 'Michael Brown', age: 58, gender: 'Male', bloodGroup: 'O-', condition: 'Fracture', room: '102-D', status: 'Stable', lastVisit: '2023-11-19' },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'A1', patientName: 'Alice Johnson', doctorName: 'Dr. Smith', department: 'Cardiology', time: '09:30 AM', status: 'Scheduled' },
  { id: 'A2', patientName: 'Bob Thompson', doctorName: 'Dr. Garcia', department: 'Neurology', time: '10:45 AM', status: 'Scheduled' },
  { id: 'A3', patientName: 'Clara Oswald', doctorName: 'Dr. Lee', department: 'Orthopedics', time: '01:15 PM', status: 'Completed' },
  { id: 'A4', patientName: 'David Tennant', doctorName: 'Dr. Who', department: 'General', time: '02:30 PM', status: 'Cancelled' },
];

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: <Activity className="w-5 h-5" />, path: '/' },
  { label: 'Patients', icon: <Users className="w-5 h-5" />, path: '/patients' },
  { label: 'Appointments', icon: <Calendar className="w-5 h-5" />, path: '/appointments' },
  { label: 'Doctors', icon: <Stethoscope className="w-5 h-5" />, path: '/doctors' },
  { label: 'Rooms', icon: <Building2 className="w-5 h-5" />, path: '/rooms' },
  { label: 'Billing', icon: <CreditCard className="w-5 h-5" />, path: '/billing' },
];

export const CHART_DATA = [
  { name: 'Mon', patients: 45, surgery: 12 },
  { name: 'Tue', patients: 52, surgery: 15 },
  { name: 'Wed', patients: 48, surgery: 10 },
  { name: 'Thu', patients: 61, surgery: 18 },
  { name: 'Fri', patients: 55, surgery: 14 },
  { name: 'Sat', patients: 40, surgery: 8 },
  { name: 'Sun', patients: 35, surgery: 5 },
];
