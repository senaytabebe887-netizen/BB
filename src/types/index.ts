export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
  priority: 'low' | 'medium' | 'high';
  dueDate: Date;
  assignee: string;
  category: string;
  progress: number;
  estimatedHours: number;
  tags: string[];
  vehicleId?: string;
  location?: string;
  deviceType?: 'gps' | 'fuel-sensor';
  fuelTankCount?: number;
  actualHours?: number;
  completedAt?: Date;
}

export type ViewMode = 'vehicles' | 'live-progress' | 'schedule-summary';

export interface FilterOptions {
  status: string;
  priority: string;
  assignee?: string;
  category?: string;
  location?: string;
  vehicleType?: string;
}

export interface Vehicle {
  id: string;
  vehicleType: string;
  location: string;
  fuelTanks: number;
  gpsRequired: boolean;
  fuelSensorsRequired: number;
  licensePlate?: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface InstallationSchedule {
  id: string;
  vehicleId: string;
  scheduledDate: Date;
  timeSlot: string;
  location: string;
  tasks: Task[];
  status: 'pending' | 'in-progress' | 'completed';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  location: string;
  workload: number; // percentage
}

export interface ProjectStats {
  totalVehicles: number;
  completedVehicles: number;
  totalGpsDevices: number;
  totalFuelSensors: number;
  regionStats: {
    [region: string]: {
      vehicles: number;
      gpsDevices: number;
      fuelSensors: number;
      duration: number;
    };
  };
}

export type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';
export type ProgressBarVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'secondary';
