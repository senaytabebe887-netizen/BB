import React from 'react';
import { Users, Clock } from 'lucide-react';
import { InstallationSchedule } from '../types';
import { WORK_SCHEDULE, formatTime } from '../constants/schedule';

interface ScheduleTimelineProps {
  currentDay: number;
  currentDate: Date;
  schedules: InstallationSchedule[];
  currentTime: Date;
}

export const ScheduleTimeline: React.FC<ScheduleTimelineProps> = ({
  currentDay,
  currentTime
}) => {
  // Calculate current time position from 8:00 AM to 7:00 PM (display bounds)
  const currentHour = currentTime.getHours();
  const currentMinute = currentTime.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;

  // Timeline display bounds: 8:00 AM to 7:00 PM (for visual buffer)
  const timelineStart = WORK_SCHEDULE.TIMELINE_START; // 8:00 AM
  const timelineEnd = WORK_SCHEDULE.TIMELINE_END;     // 7:00 PM
  const totalTimelineDuration = timelineEnd - timelineStart; // 11 hours

  // Calculate position as percentage - always show indicator with proper work hours logic
  let timePosition = 0;
  let isAfterWorkHours = false;
  let isBeforeWorkHours = false;
  
  // Always calculate the current time position relative to the timeline bounds
  // Timeline runs from 8:00 AM to 7:00 PM for display purposes
  timePosition = ((currentTimeInMinutes - timelineStart) / totalTimelineDuration) * 100;
  
  // Clamp position to timeline bounds (0% to 100%)
  timePosition = Math.max(0, Math.min(100, timePosition));
  
  // Determine work status based on current time
  if (currentTimeInMinutes < WORK_SCHEDULE.WORK_DAY_START) {
    // Before 8:30 AM (work start)
    isBeforeWorkHours = true;
  } else if (currentTimeInMinutes > WORK_SCHEDULE.WORK_DAY_END) {
    // After 5:30 PM (work end) - but keep animating until REALTIME_STOP
    isAfterWorkHours = true;
  }
  
  // Check if completely outside timeline display bounds
  if (currentTimeInMinutes > timelineEnd) {
    // Even when after timeline, keep indicator at the end
    timePosition = 100;
  }



  // Helper function to calculate task position based on timeline display bounds
  const calculateTaskPosition = (startTime: string, endTime: string) => {
    const parseTime = (timeStr: string): number => {
      const [time, period] = timeStr.split(' ');
      let [hours, minutes = 0] = time.split(':').map(Number);
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      return hours * 60 + (minutes || 0);
    };
    
    const startMinutes = parseTime(startTime);
    const endMinutes = parseTime(endTime);
    const startPercent = ((startMinutes - timelineStart) / totalTimelineDuration) * 100;
    const duration = endMinutes - startMinutes;
    const widthPercent = (duration / totalTimelineDuration) * 100;
    
    return { startPercent, widthPercent };
  };

  // Task category color mapping - simplified to just 3 main categories
  const taskCategoryColors = {
    'installation': 'bg-blue-600', // All installation tasks
    'configuration': 'bg-purple-600', // All configuration/setup tasks
    'validation': 'bg-teal-600', // All testing/documentation/QA tasks
    'break': 'bg-amber-500', // Lunch break
  };

  // Enhanced task timeline with simplified colors - Work hours: 8:30 AM - 5:30 PM
  const timelineTasks = [
    {
      name: 'GPS Device Installation',
      startTime: '8:30 AM',
      endTime: '11:30 AM',
      ...calculateTaskPosition('8:30 AM', '11:30 AM'),
      color: taskCategoryColors.installation,
      category: 'installation',
      row: 0,
      assignee: 'Tewachew'
    },
    {
      name: 'Fuel Sensor Installation',
      startTime: '8:30 AM',
      endTime: '10:30 AM',
      ...calculateTaskPosition('8:30 AM', '10:30 AM'),
      color: taskCategoryColors.installation,
      category: 'installation',
      row: 1,
      assignee: 'Mandefro'
    },
    {
      name: 'System Configuration',
      startTime: '10:30 AM',
      endTime: '12:30 PM',
      ...calculateTaskPosition('10:30 AM', '12:30 PM'),
      color: taskCategoryColors.configuration,
      category: 'configuration',
      row: 2,
      assignee: 'Abebaw'
    },
    {
      name: 'Lunch Break',
      startTime: '12:30 PM',
      endTime: '1:30 PM',
      ...calculateTaskPosition('12:30 PM', '1:30 PM'),
      color: taskCategoryColors.break,
      category: 'break',
      row: 3,
      assignee: 'All Team'
    },
    {
      name: 'Testing & Calibration',
      startTime: '1:30 PM',
      endTime: '4:30 PM',
      ...calculateTaskPosition('1:30 PM', '4:30 PM'),
      color: taskCategoryColors.validation,
      category: 'validation',
      row: 4,
      assignee: 'Abebaw'
    },
    {
      name: 'Documentation & QA',
      startTime: '4:30 PM',
      endTime: '5:30 PM',
      ...calculateTaskPosition('4:30 PM', '5:30 PM'),
      color: taskCategoryColors.validation,
      category: 'validation',
      row: 5,
      assignee: 'Abebaw'
    },
    {
      name: 'Vehicle #2 - GPS Install',
      startTime: '1:30 PM',
      endTime: '4:30 PM',
      ...calculateTaskPosition('1:30 PM', '4:30 PM'),
      color: taskCategoryColors.installation,
      category: 'installation',
      row: 0,
      assignee: 'Tewachew'
    },
    {
      name: 'Vehicle #2 - Fuel Sensor',
      startTime: '1:30 PM',
      endTime: '3:30 PM',
      ...calculateTaskPosition('1:30 PM', '3:30 PM'),
      color: taskCategoryColors.installation,
      category: 'installation',
      row: 1,
      assignee: 'Mandefro'
    }
  ];

  // Determine if it's currently work hours
  const isWorkHours = currentTimeInMinutes >= WORK_SCHEDULE.WORK_DAY_START && currentTimeInMinutes <= WORK_SCHEDULE.WORK_DAY_END;
  const isLunchTime = currentTimeInMinutes >= WORK_SCHEDULE.LUNCH_START && currentTimeInMinutes <= WORK_SCHEDULE.LUNCH_END;

  return (
    <div className="h-full bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
      {/* Clean Minimal Header */}
      <div className="p-6 border-b border-gray-200 bg-white flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="px-4 py-2 bg-indigo-600 text-white rounded-lg">
              <span className="text-sm font-semibold">TEAM A</span>
            </div>
            <div className="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg border border-gray-300">
              <span className="text-sm font-semibold">Day {currentDay}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              isWorkHours 
                ? isLunchTime 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-emerald-500 text-white'
                : 'bg-gray-500 text-white'
            }`}>
              {isWorkHours 
                ? isLunchTime 
                  ? 'LUNCH TIME' 
                  : 'WORK HOURS'
                : 'OFF HOURS'
              }
            </div>
            <div className="px-3 py-1.5 bg-gray-100 text-gray-900 rounded-lg border border-gray-300">
              <span className="text-xs font-semibold">{formatTime(currentTime)}</span>
            </div>
            {/* Debug indicator */}
            <div className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-mono">
              Pos: {Math.round(timePosition)}%
            </div>
          </div>
        </div>

      </div>

      {/* Timeline Content - Clean Layout */}
      <div className="relative bg-gray-50 flex-grow flex flex-col">
        {/* Floating Digital Time Counter - Above Timeline */}
        <div 
          className={`absolute top-2 px-4 py-2 text-white rounded-lg font-bold shadow-xl border-2 border-white z-50 transition-all duration-1000 ease-out ${
            isAfterWorkHours ? 'bg-red-600' :
            isBeforeWorkHours ? 'bg-blue-500' :
            isLunchTime ? 'bg-amber-500' :
            'bg-emerald-500'
          }`}
          style={{ 
            left: `calc(${11}rem + ${timePosition}% - 60px)`,
            transition: 'all 1s ease-out'
          }}
        >
          <div className="flex items-center space-x-2">
            <Clock className={`w-4 h-4 ${
              isWorkHours && !isLunchTime ? 'animate-spin' : ''
            }`} style={{
              animationDuration: isWorkHours && !isLunchTime ? '2s' : undefined
            }} />
            <div className="flex flex-col">
              {/* Digital Time Display */}
              <div className="text-lg font-mono font-black tracking-wide">
                {formatTime(currentTime)}
              </div>
              {/* Status Badge */}
              <div className="text-xs font-semibold opacity-90 text-center">
                {isAfterWorkHours ? 'COMPLETED' :
                 isBeforeWorkHours ? 'PRE-WORK' :
                 isLunchTime ? 'LUNCH' :
                 'ACTIVE'}
              </div>
            </div>
          </div>
          
          {/* Progress indicator on the floating counter */}
          <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white/30 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-1000 ease-out ${
              isAfterWorkHours ? 'bg-white w-full' :
              'bg-white/70 animate-pulse'
            }`} style={{
              width: `${Math.min(100, Math.max(0, timePosition))}%`
            }}></div>
          </div>
        </div>
        
        <div className="p-6 flex-grow flex flex-col">
          <div className="flex space-x-6 h-full">
            {/* Team Info Column - Minimal */}
            <div className="w-44 space-y-3 flex-shrink-0">
              <div className="p-3 bg-white border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-semibold text-gray-900">TEAM A Day {currentDay}</span>
                </div>
              </div>
              
              {/* Task Legend - Simplified Categories */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">TASK CATEGORIES</h4>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 p-2 bg-white border border-gray-200 rounded">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                    <span className="text-xs font-medium text-gray-700">Installation</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-white border border-gray-200 rounded">
                    <div className="w-2.5 h-2.5 rounded-full bg-purple-600"></div>
                    <span className="text-xs font-medium text-gray-700">Configuration</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-white border border-gray-200 rounded">
                    <div className="w-2.5 h-2.5 rounded-full bg-teal-600"></div>
                    <span className="text-xs font-medium text-gray-700">Validation</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-white border border-gray-200 rounded">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                    <span className="text-xs font-medium text-gray-700">Break</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Timeline Grid - Professional Layout */}
            <div className="flex-1 relative flex flex-col">
              {/* Time Grid Background with Complete Hour Markers */}
              <div className="absolute top-0 left-0 right-0 bottom-12 bg-white border border-gray-200 rounded">
                {/* Simplified Time Grid - Clean hour markers */}
                {Array.from({ length: 12 }, (_, i) => {
                  // Timeline: 8:00 AM to 7:00 PM (every hour)
                  const hour = 8 + i;
                  let time = hour <= 12 ? `${hour}:00 AM` : `${hour - 12}:00 PM`;
                  if (hour === 12) time = '12:00 PM';
                  const minutes = hour * 60;
                  
                  // Calculate position from 8:00 AM (0%) to 7:00 PM (100%)
                  const position = ((minutes - timelineStart) / totalTimelineDuration) * 100;
                  
                  // Only mark essential times
                  const isEssential = hour === 8 || hour === 12 || hour === 13 || hour === 17 || hour === 19;
                  
                  return (
                    <div
                      key={i}
                      className={`absolute top-0 bottom-0 ${
                        isEssential ? 'w-0.5 bg-gray-300' : 'w-px bg-gray-100'
                      }`}
                      style={{ left: `${position}%` }}
                    >
                      {/* Time Labels - Only for essential times */}
                      {isEssential && (
                        <div className="absolute -top-6 -left-6 text-xs font-medium text-gray-600 whitespace-nowrap">
                          {time}
                        </div>
                      )}
                    </div>
                  );
                })}
                
                {/* Simplified 30-minute interval markers - only during work hours */}
                {Array.from({ length: 20 }, (_, i) => {
                  const intervalMinutes = timelineStart + (i + 1) * 30; // Every 30 minutes
                  if (intervalMinutes >= timelineEnd) return null;
                  
                  const position = ((intervalMinutes - timelineStart) / totalTimelineDuration) * 100;
                  const isHourMark = intervalMinutes % 60 === 0; // Is it an hour mark?
                  
                  if (isHourMark) return null; // Skip hour marks (already handled above)
                  
                  // Only show 30-min markers during key periods (work hours)
                  const isWorkPeriod = intervalMinutes >= WORK_SCHEDULE.WORK_DAY_START && intervalMinutes <= WORK_SCHEDULE.WORK_DAY_END;
                  if (!isWorkPeriod) return null;
                  
                  return (
                    <div
                      key={`interval-${i}`}
                      className="absolute top-0 bottom-0 w-px bg-gray-100"
                      style={{ left: `${position}%` }}
                    >
                      <div className="absolute -top-0.5 -left-0.5 w-1 h-1 bg-gray-300 rounded-full"></div>
                    </div>
                  );
                })}
                
                {/* Key Work Boundaries - Simplified */}
                {/* Work Start - 8:30 AM */}
                <div 
                  className="absolute w-0.5 bg-green-500 z-20"
                  style={{ 
                    left: `${((WORK_SCHEDULE.WORK_DAY_START - timelineStart) / totalTimelineDuration) * 100}%`,
                    top: '0',
                    bottom: '0'
                  }}
                >
                  <div className="absolute -top-5 -left-6 px-2 py-1 bg-green-500 text-white text-xs rounded font-medium whitespace-nowrap">
                    8:30 AM
                  </div>
                </div>
                
                {/* Lunch Start - 12:30 PM */}
                <div 
                  className="absolute w-0.5 bg-amber-400 z-20"
                  style={{ 
                    left: `${((WORK_SCHEDULE.LUNCH_START - timelineStart) / totalTimelineDuration) * 100}%`,
                    top: '0',
                    bottom: '0'
                  }}
                >
                  <div className="absolute -top-5 -left-6 px-2 py-1 bg-amber-400 text-white text-xs rounded font-medium whitespace-nowrap">
                    12:30 PM
                  </div>
                </div>
                
                {/* Lunch End - 1:30 PM */}
                <div 
                  className="absolute w-0.5 bg-emerald-500 z-20"
                  style={{ 
                    left: `${((WORK_SCHEDULE.LUNCH_END - timelineStart) / totalTimelineDuration) * 100}%`,
                    top: '0',
                    bottom: '0'
                  }}
                >
                  <div className="absolute -top-5 -left-5 px-2 py-1 bg-emerald-500 text-white text-xs rounded font-medium whitespace-nowrap">
                    1:30 PM
                  </div>
                </div>
                
                {/* Work End - 5:30 PM */}
                <div 
                  className="absolute w-0.5 bg-red-500 z-20"
                  style={{ 
                    left: `${((WORK_SCHEDULE.WORK_DAY_END - timelineStart) / totalTimelineDuration) * 100}%`,
                    top: '0',
                    bottom: '0'
                  }}
                >
                  <div className="absolute -top-5 -left-5 px-2 py-1 bg-red-500 text-white text-xs rounded font-medium whitespace-nowrap">
                    5:30 PM
                  </div>
                </div>
              </div>
              
              {/* Task Bars - Clean Design with Simplified Colors */}
              {timelineTasks.map((task, index) => {
                // Calculate dynamic row height
                const availableHeight = 500; // Approximate available height
                const rowHeight = Math.max(50, availableHeight / 10); // 10 rows with spacing for extended schedule
                
                return (
                  <div
                    key={`${task.name}-${index}`}
                    className="absolute flex items-center group"
                    style={{
                      left: `${task.startPercent}%`,
                      width: `${task.widthPercent}%`,
                      top: `${40 + (index % 6) * (rowHeight + 10)}px`,
                      height: '40px'
                    }}
                  >
                    <div className={`
                      h-full w-full rounded ${task.color}
                      flex items-center px-3 text-white text-sm font-medium
                      border border-white/20 transition-all duration-200
                      hover:opacity-90 hover:shadow-md
                    `}>
                      <span className="truncate">{task.name}</span>
                      
                      {/* Task Time Info - Minimal */}
                      <div className="absolute -top-8 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <div className="px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap">
                          {task.startTime} - {task.endTime} • {task.assignee}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* Lunch Break - Clean Design */}
              <div 
                className="absolute bg-amber-100 border-l-2 border-amber-400"
                style={{ 
                  left: `${calculateTaskPosition('12:30 PM', '1:30 PM').startPercent}%`, 
                  width: `${calculateTaskPosition('12:30 PM', '1:30 PM').widthPercent}%`,
                  top: '30px',
                  bottom: '30px'
                }}
              >
                <div className="h-full flex items-center justify-center">
                  <div className="transform -rotate-90 text-xs font-semibold text-amber-700 whitespace-nowrap">
                    LUNCH
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Current Time Indicator - Enhanced with Digital Counter */}
        <div 
          className={`absolute top-0 bottom-12 w-2 z-40 transition-all duration-1000 ease-out ${
            isAfterWorkHours ? 'bg-red-600' :       // After 5:30 PM - stopped at realtime stop
            isBeforeWorkHours ? 'bg-blue-500' :     // Before 8:30 AM
            isLunchTime ? 'bg-amber-500' :          // During lunch break
            'bg-emerald-500'                        // During work hours
          }`}
          style={{ 
            left: `calc(${11}rem + ${timePosition}%)`,
            transform: `translateX(-50%)`,
            transition: 'all 1s ease-out'
          }}
        >
          {/* Time Indicator Dot - Enhanced Visibility with Animation */}
          <div className={`absolute -top-4 -left-3 w-6 h-6 rounded-full border-3 border-white shadow-lg transition-all duration-1000 ${
            isAfterWorkHours ? 'bg-red-600 animate-pulse' :       // Work completed - pulsing red
            isBeforeWorkHours ? 'bg-blue-500 animate-pulse' : // Before work - pulsing blue
            isLunchTime ? 'bg-amber-500 animate-bounce' :     // Lunch time - bouncing amber
            'bg-emerald-500 animate-pulse'                    // Active work - pulsing green
          }`}>
            {/* Inner glowing dot for more visibility */}
            <div className={`absolute inset-1 rounded-full animate-ping ${
              isAfterWorkHours ? 'bg-red-400' :
              isBeforeWorkHours ? 'bg-blue-400' :
              isLunchTime ? 'bg-amber-400' :
              'bg-emerald-400'
            }`}></div>
          </div>
          
          {/* Ripple effect for active hours */}
          {(isWorkHours && !isLunchTime) && (
            <div className="absolute -top-2 -left-1 w-4 h-4 bg-emerald-400/30 rounded-full animate-ping"></div>
          )}
          
          {/* Real-time Progress Bar - Visual Enhancement */}
          <div className={`absolute -bottom-4 -left-12 w-24 h-2 bg-gray-200 rounded-full overflow-hidden shadow-md ${
            isAfterWorkHours ? 'opacity-100' : 'opacity-75'
          }`}>
            <div className={`h-full transition-all duration-1000 ease-out ${
              isAfterWorkHours ? 'bg-red-500 w-full' :
              isBeforeWorkHours ? 'bg-blue-500 animate-pulse' :
              isLunchTime ? 'bg-amber-500 animate-pulse' :
              'bg-emerald-500 animate-pulse'
            }`} style={{
              width: `${Math.min(100, Math.max(10, timePosition))}%`
            }}></div>
          </div>
        </div>

        {/* Session Indicators - Clean - Moved higher to prevent hiding */}
        <div className="absolute bottom-6 left-0 right-0 px-6">
          <div className="flex justify-center gap-4">
            {/* Morning */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <span>Morning (8:30-12:30)</span>
            </div>

            {/* Afternoon */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-medium">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              <span>Afternoon (1:30-5:30)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};