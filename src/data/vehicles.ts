import { Vehicle, InstallationSchedule, TeamMember } from '../types';
import { WORK_SCHEDULE } from '../constants/schedule';

// Project start date - January 15, 2025 as Day 1
export const projectStartDate = new Date('2025-01-15');

// Utility function to calculate location statistics
export const calculateLocationStats = (vehicles: Vehicle[]) => {
  return vehicles.reduce((acc, vehicle) => {
    if (!acc[vehicle.location]) {
      acc[vehicle.location] = { total: 0, completed: 0, inProgress: 0, pending: 0 };
    }
    acc[vehicle.location].total++;
    acc[vehicle.location][vehicle.status === 'in-progress' ? 'inProgress' : vehicle.status]++;
    return acc;
  }, {} as Record<string, { total: number; completed: number; inProgress: number; pending: number }>);
};

export const vehicles: Vehicle[] = [
  // Bahir Dar Vehicles
  { id: 'V001', vehicleType: 'FORD/D/P/UP RANGER', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V002', vehicleType: 'FORD/D/P/UP RANGER', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V003', vehicleType: 'FORD/D/P/UP RANGER', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V004', vehicleType: 'FORD/D/P/UP RANGER', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V005', vehicleType: 'MAZDA/PICKUP W9AT', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V006', vehicleType: 'Mercedes bus MCV260', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V007', vehicleType: 'Toyota land cruiser', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V008', vehicleType: 'MAZDA/PICKUP W9AT', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V009', vehicleType: 'Mercedes bus MCV260', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V010', vehicleType: 'UD truck CV86BLLDL', location: 'Bahir Dar', fuelTanks: 2, gpsRequired: true, fuelSensorsRequired: 2, status: 'pending' },
  { id: 'V011', vehicleType: 'Mitsubishi K777JENSU', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V012', vehicleType: 'Terios j120cg', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V013', vehicleType: 'MAZDA/PICKUP BT-50', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V014', vehicleType: 'Mitsubishi (k777jensl)', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V015', vehicleType: 'Cherry c7180elkkhb0018', location: 'Bahir Dar', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  
  // Kombolcha Vehicles
  { id: 'V016', vehicleType: 'FORD/D/P/UP RANGER', location: 'Kombolcha', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V017', vehicleType: 'MAZDA/R/D/UP BT-50', location: 'Kombolcha', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V018', vehicleType: 'Mercedes bus MCV5115', location: 'Kombolcha', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V019', vehicleType: 'Toyota Pickup LN166L-PRMDS', location: 'Kombolcha', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V020', vehicleType: 'Mitsubishi K34)JUNJJC', location: 'Kombolcha', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V021', vehicleType: 'UD truck CV86BLLDL', location: 'Kombolcha', fuelTanks: 2, gpsRequired: true, fuelSensorsRequired: 2, status: 'pending' },
  
  // Addis Ababa Vehicles
  { id: 'V022', vehicleType: 'FORD/D/P/UP RANGER', location: 'Addis Ababa', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V023', vehicleType: 'MAZDA/PICKUP-626', location: 'Addis Ababa', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
  { id: 'V024', vehicleType: 'Cherry c7180elkkhb0018', location: 'Addis Ababa', fuelTanks: 1, gpsRequired: true, fuelSensorsRequired: 1, status: 'pending' },
];

export const teamMembers: TeamMember[] = [
  { id: 'TM001', name: 'Tewachew', role: 'GPS Installation Specialist', specialization: ['GPS Installation', 'Hardware'], location: 'All', workload: 85 },
  { id: 'TM002', name: 'Mandefro', role: 'Fuel Sensor Specialist', specialization: ['Fuel Sensors', 'Calibration'], location: 'All', workload: 90 },
  { id: 'TM003', name: 'Abebaw', role: 'System Configuration Lead', specialization: ['Configuration', 'Software', 'QA'], location: 'All', workload: 75 },
];

// Specific vehicle schedule mapping based on vehicle_installation_schedule.md
const vehicleScheduleMapping: Record<string, { day: number; timeSlot: 'morning' | 'afternoon'; vehicleNumber: number }> = {
  // Bahir Dar - Days 1-8
  'V001': { day: 1, timeSlot: 'morning', vehicleNumber: 1 },   // Day 1, 8:30-11:30 AM
  'V002': { day: 1, timeSlot: 'afternoon', vehicleNumber: 2 },  // Day 1, 1:30-5:30 PM
  'V003': { day: 2, timeSlot: 'morning', vehicleNumber: 3 },   // Day 2, 8:30-11:30 AM
  'V004': { day: 2, timeSlot: 'afternoon', vehicleNumber: 4 },  // Day 2, 1:30-5:30 PM
  'V005': { day: 3, timeSlot: 'morning', vehicleNumber: 5 },   // Day 3, 8:30-11:30 AM - MAZDA/PICKUP W9AT
  'V006': { day: 3, timeSlot: 'afternoon', vehicleNumber: 6 },  // Day 3, 1:30-5:30 PM - Mercedes bus MCV260
  'V007': { day: 4, timeSlot: 'morning', vehicleNumber: 7 },   // Day 4, 8:30-11:30 AM - Toyota land cruiser
  'V008': { day: 4, timeSlot: 'afternoon', vehicleNumber: 8 },  // Day 4, 1:30-5:30 PM - MAZDA/PICKUP W9AT
  'V009': { day: 5, timeSlot: 'morning', vehicleNumber: 9 },   // Day 5, 8:30-11:30 AM - Mercedes bus MCV260
  'V010': { day: 5, timeSlot: 'afternoon', vehicleNumber: 10 }, // Day 5, 1:30-5:30 PM - UD truck CV86BLLDL (2 tanks)
  'V011': { day: 6, timeSlot: 'morning', vehicleNumber: 11 },  // Day 6, 8:30-11:30 AM - Mitsubishi K777JENSU
  'V012': { day: 6, timeSlot: 'afternoon', vehicleNumber: 12 }, // Day 6, 1:30-5:30 PM - Terios j120cg
  'V013': { day: 7, timeSlot: 'morning', vehicleNumber: 13 },  // Day 7, 8:30-11:30 AM - MAZDA/PICKUP BT-50
  'V014': { day: 7, timeSlot: 'afternoon', vehicleNumber: 14 }, // Day 7, 1:30-5:30 PM - Mitsubishi (k777jensl)
  'V015': { day: 8, timeSlot: 'morning', vehicleNumber: 15 },  // Day 8, 8:30-11:30 AM - Cherry c7180elkkhb0018
  
  // Day 9 - Travel/logistics day (no installations)
  
  // Kombolcha - Days 10-12
  'V016': { day: 10, timeSlot: 'morning', vehicleNumber: 16 },  // Day 10, 8:30-11:30 AM - FORD/D/P/UP RANGER
  'V017': { day: 10, timeSlot: 'afternoon', vehicleNumber: 17 }, // Day 10, 1:30-5:30 PM - MAZDA/R/D/UP BT-50
  'V018': { day: 11, timeSlot: 'morning', vehicleNumber: 18 },  // Day 11, 8:30-11:30 AM - Mercedes bus MCV5115
  'V019': { day: 11, timeSlot: 'afternoon', vehicleNumber: 19 }, // Day 11, 1:30-5:30 PM - Toyota Pickup LN166L-PRMDS
  'V020': { day: 12, timeSlot: 'morning', vehicleNumber: 20 },  // Day 12, 8:30-11:30 AM - Mitsubishi K34)JUNJJC
  'V021': { day: 12, timeSlot: 'afternoon', vehicleNumber: 21 }, // Day 12, 1:30-5:30 PM - UD truck CV86BLLDL (2 tanks)
  
  // Addis Ababa - Days 13-14
  'V022': { day: 13, timeSlot: 'morning', vehicleNumber: 22 },  // Day 13, 8:30-11:30 AM - FORD/D/P/UP RANGER
  'V023': { day: 13, timeSlot: 'afternoon', vehicleNumber: 23 }, // Day 13, 1:30-5:30 PM - MAZDA/PICKUP-626
  'V024': { day: 14, timeSlot: 'morning', vehicleNumber: 24 },  // Day 14, 8:30-11:30 AM - Cherry c7180elkkhb0018
};

export const getVehicleScheduleInfo = (vehicleId: string) => {
  return vehicleScheduleMapping[vehicleId] || null;
};

// Helper function to get vehicles scheduled for a specific day
export const getVehiclesForDay = (day: number): Vehicle[] => {
  const vehicleIds = Object.keys(vehicleScheduleMapping).filter(
    vehicleId => vehicleScheduleMapping[vehicleId].day === day
  );
  return vehicles.filter(vehicle => vehicleIds.includes(vehicle.id));
};

// Helper function to check if a day is a travel/logistics day
export const isTravelDay = (day: number): boolean => {
  return day === 9; // Day 9 is travel day to Kombolcha
};

export const generateInstallationSchedule = (): InstallationSchedule[] => {
  const schedules: InstallationSchedule[] = [];
  
  // Generate schedules based on exact vehicle_installation_schedule.md mapping
  Object.entries(vehicleScheduleMapping).forEach(([vehicleId, scheduleInfo]) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;
    
    // Calculate the actual date for this day
    const scheduleDate = new Date(projectStartDate);
    scheduleDate.setDate(projectStartDate.getDate() + scheduleInfo.day - 1);
    
    // Determine time slot string
    const timeSlotString = scheduleInfo.timeSlot === 'morning' 
      ? WORK_SCHEDULE.MORNING_SLOT 
      : WORK_SCHEDULE.AFTERNOON_SLOT;
    
    schedules.push({
      id: `SCH-${vehicle.id}`,
      vehicleId: vehicle.id,
      scheduledDate: scheduleDate,
      timeSlot: timeSlotString,
      location: vehicle.location,
      tasks: generateTasksForVehicle(vehicle),
      status: 'pending'
    });
  });
  
  // Sort schedules by date and time slot for proper ordering
  return schedules.sort((a, b) => {
    const dateCompare = a.scheduledDate.getTime() - b.scheduledDate.getTime();
    if (dateCompare !== 0) return dateCompare;
    
    // If same date, morning comes before afternoon
    const aIsMorning = a.timeSlot.includes('AM');
    const bIsMorning = b.timeSlot.includes('AM');
    if (aIsMorning && !bIsMorning) return -1;
    if (!aIsMorning && bIsMorning) return 1;
    
    return 0;
  });
};

const generateTasksForVehicle = (vehicle: Vehicle) => {
  const baseTasks = [
    {
      id: `${vehicle.id}-GPS`,
      title: `GPS Device Installation - ${vehicle.vehicleType}`,
      description: `Install GPS tracking device for ${vehicle.vehicleType} at ${vehicle.location}`,
      status: 'pending' as const,
      priority: 'high' as const,
      dueDate: new Date(),
      assignee: 'Tewachew',
      category: 'GPS Installation',
      progress: 0,
      estimatedHours: 3,
      tags: ['GPS', 'Hardware', 'Installation'],
      vehicleId: vehicle.id,
      location: vehicle.location,
      deviceType: 'gps' as const
    }
  ];
  
  // Add fuel sensor tasks based on tank count
  for (let i = 1; i <= vehicle.fuelSensorsRequired; i++) {
    baseTasks.push({
      id: `${vehicle.id}-FUEL-${i}`,
      title: `Fuel Sensor Installation ${vehicle.fuelSensorsRequired > 1 ? `#${i}` : ''} - ${vehicle.vehicleType}`,
      description: `Install fuel level sensor ${vehicle.fuelSensorsRequired > 1 ? `for tank ${i}` : ''} on ${vehicle.vehicleType}`,
      status: 'pending' as const,
      priority: 'high' as const,
      dueDate: new Date(),
      assignee: 'Mandefro',
      category: 'Fuel Sensor Installation',
      progress: 0,
      estimatedHours: 2,
      tags: ['Fuel Sensor', 'Hardware', 'Installation'],
      vehicleId: vehicle.id,
      location: vehicle.location,
      deviceType: 'fuel-sensor' as const,
      fuelTankCount: vehicle.fuelTanks
    });
  }
  
  // Add configuration, testing, and documentation tasks
  baseTasks.push(
    {
      id: `${vehicle.id}-CONFIG`,
      title: `System Configuration - ${vehicle.vehicleType}`,
      description: `Configure GPS and fuel monitoring system for ${vehicle.vehicleType}`,
      status: 'pending' as const,
      priority: 'medium' as const,
      dueDate: new Date(),
      assignee: 'Abebaw',
      category: 'Configuration',
      progress: 0,
      estimatedHours: 1.5,
      tags: ['Configuration', 'Software', 'Setup'],
      vehicleId: vehicle.id,
      location: vehicle.location
    },
    {
      id: `${vehicle.id}-TEST`,
      title: `Testing & Calibration - ${vehicle.vehicleType}`,
      description: `Test and calibrate GPS tracking and fuel level monitoring systems`,
      status: 'pending' as const,
      priority: 'high' as const,
      dueDate: new Date(),
      assignee: 'Abebaw',
      category: 'Testing',
      progress: 0,
      estimatedHours: 2,
      tags: ['Testing', 'QA', 'Calibration'],
      vehicleId: vehicle.id,
      location: vehicle.location
    },
    {
      id: `${vehicle.id}-DOC`,
      title: `Documentation & Handover - ${vehicle.vehicleType}`,
      description: `Complete installation documentation and vehicle handover`,
      status: 'pending' as const,
      priority: 'low' as const,
      dueDate: new Date(),
      assignee: 'Abebaw',
      category: 'Documentation',
      progress: 0,
      estimatedHours: 0.5,
      tags: ['Documentation', 'Handover', 'Records'],
      vehicleId: vehicle.id,
      location: vehicle.location
    }
  );
  
  return baseTasks;
};
