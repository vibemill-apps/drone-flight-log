export interface Flight {
  id: string;
  date: string;
  durationMinutes: number;
  batteryCycles: number;
  motorStrain: number; // 0-1
  hardLanding: boolean;
  notes: string;
}

export interface MaintenanceItem {
  component: string;
  dueHours: number;
  currentHours: number;
  status: 'ok' | 'due' | 'overdue';
}

export const flights: Flight[] = [
  { id: 'FL-001', date: '2025-03-10', durationMinutes: 12.3, batteryCycles: 4, motorStrain: 0.12, hardLanding: false, notes: 'Routine test flight' },
  { id: 'FL-002', date: '2025-03-12', durationMinutes: 8.7, batteryCycles: 3, motorStrain: 0.45, hardLanding: true, notes: 'Hard landing on grass; prop inspection needed' },
  { id: 'FL-003', date: '2025-03-14', durationMinutes: 15.1, batteryCycles: 5, motorStrain: 0.08, hardLanding: false, notes: 'Autonomous waypoint mission' },
  { id: 'FL-004', date: '2025-03-16', durationMinutes: 6.2, batteryCycles: 2, motorStrain: 0.67, hardLanding: false, notes: 'Motor strain detected during climb' },
  { id: 'FL-005', date: '2025-03-18', durationMinutes: 10.0, batteryCycles: 4, motorStrain: 0.22, hardLanding: true, notes: 'Hard landing on concrete; check landing gear' },
];

export const maintenanceSchedule: MaintenanceItem[] = [
  { component: 'Propellers', dueHours: 50, currentHours: 42.3, status: 'ok' },
  { component: 'Motors', dueHours: 100, currentHours: 42.3, status: 'ok' },
  { component: 'Battery pack #1', dueHours: 30, currentHours: 28.0, status: 'due' },
  { component: 'Battery pack #2', dueHours: 30, currentHours: 32.5, status: 'overdue' },
  { component: 'Frame screws', dueHours: 20, currentHours: 19.0, status: 'due' },
];

export function getTotalFlightHours(): number {
  return flights.reduce((sum, f) => sum + f.durationMinutes, 0) / 60;
}

export function getAverageFlightTimeMinutes(): number {
  return flights.reduce((sum, f) => sum + f.durationMinutes, 0) / flights.length;
}

export function getTotalBatteryCycles(): number {
  return flights.reduce((sum, f) => sum + f.batteryCycles, 0);
}

export function getAnomalyCount(): number {
  return flights.filter(f => f.hardLanding || f.motorStrain > 0.3).length;
}

export function getUpcomingMaintenance(): MaintenanceItem[] {
  return maintenanceSchedule.filter(m => m.status !== 'ok');
}
// works
// not sure why
// idk
// adjust
