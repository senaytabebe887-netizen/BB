// Work schedule constants - Work hours: 8:30 AM to 5:30 PM, Real-time stops at 6:30 PM, Timeline display: 8:00 AM to 7:00 PM
export const WORK_SCHEDULE = {
  // Work day timing (in minutes from midnight)
  WORK_DAY_START: 8.5 * 60, // 8:30 AM = 510 minutes
  WORK_DAY_END: 17.5 * 60,  // 5:30 PM = 1050 minutes
  
  // Real-time indicator stop time
  REALTIME_STOP: 18.5 * 60, // 6:30 PM = 1110 minutes
  
  // Timeline display bounds (for visual buffer)
  TIMELINE_START: 8 * 60,   // 8:00 AM = 480 minutes
  TIMELINE_END: 19 * 60,    // 7:00 PM = 1140 minutes
  
  // Time slots
  MORNING_START: '8:30 AM',
  MORNING_END: '12:30 PM',
  AFTERNOON_START: '1:30 PM',
  AFTERNOON_END: '5:30 PM',
  
  // Break times
  LUNCH_START: 12.5 * 60,   // 12:30 PM
  LUNCH_END: 13.5 * 60,     // 1:30 PM
  
  // Time slot strings for scheduling
  MORNING_SLOT: '8:30 AM-12:30 PM',
  AFTERNOON_SLOT: '1:30 PM-5:30 PM',
} as const;

// Time formatting utility
export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
};

// Calculate work day duration
export const WORK_DAY_DURATION = WORK_SCHEDULE.WORK_DAY_END - WORK_SCHEDULE.WORK_DAY_START;
