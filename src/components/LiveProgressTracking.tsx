import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Activity, ChevronLeft, ChevronRight } from 'lucide-react';
import { generateInstallationSchedule } from '../data/vehicles';
import { WORK_SCHEDULE, formatTime } from '../constants/schedule';
import { ProgressBar } from './ui/ProgressBar';
import { ScheduleTimeline } from './ScheduleTimeline';
import { VehicleScheduleModal } from './VehicleScheduleModal';

type TimeSlot = 'morning' | 'afternoon';

export const LiveProgressTracking: React.FC = () => {
  const [activeTimeSlot, setActiveTimeSlot] = useState<TimeSlot>('morning');
  const [currentDay, setCurrentDay] = useState(1);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSelectedDay, setModalSelectedDay] = useState(1);
  
  // Update current time every second for smooth real-time animation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000); // Update every second for smooth real-time tracking
    return () => clearInterval(timer);
  }, []);

  const schedules = generateInstallationSchedule();
  // Use current real date as base for live tracking
  const today = new Date();
  const currentDate = new Date(today);
  // For demo purposes, we'll simulate the project day progression
  // In a real application, this would be calculated based on project start date
  currentDate.setDate(today.getDate() + currentDay - 1);
  
  // Get current day's schedule
  const todaySchedule = schedules.filter(schedule => 
    schedule.scheduledDate.toDateString() === currentDate.toDateString()
  );

  const morningSlots = todaySchedule.filter(schedule => 
    schedule.timeSlot.includes('AM')
  );
  
  const afternoonSlots = todaySchedule.filter(schedule => 
    schedule.timeSlot.includes('PM')
  );

  const currentSlots = activeTimeSlot === 'morning' ? morningSlots : afternoonSlots;

  // Calculate progress metrics based on current time
  const currentHour = currentTime.getHours();
  const currentMinute = currentTime.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  
  // Work periods in minutes
  const morningStart = WORK_SCHEDULE.WORK_DAY_START; // 8:30 AM
  const morningEnd = WORK_SCHEDULE.LUNCH_START;     // 12:30 PM
  const afternoonStart = WORK_SCHEDULE.LUNCH_END;   // 1:30 PM
  const afternoonEnd = 17.5 * 60;                   // 5:30 PM

  // Full workday bounds for overall progress calculation
  const workDayStart = morningStart; // 8:30 AM
  const workDayEnd = afternoonEnd;   // 5:30 PM
  
  // Calculate realistic progress based on time
  let progressMultiplier = 0;
  if (currentTimeInMinutes < morningStart) {
    // Before work starts - 0% progress
    progressMultiplier = 0;
  } else if (currentTimeInMinutes >= morningStart && currentTimeInMinutes <= morningEnd) {
    // Morning progress (0-50%)
    progressMultiplier = ((currentTimeInMinutes - morningStart) / (morningEnd - morningStart)) * 0.5;
  } else if (currentTimeInMinutes > morningEnd && currentTimeInMinutes < afternoonStart) {
    // Lunch time - maintain morning progress (50%)
    progressMultiplier = 0.5;
  } else if (currentTimeInMinutes >= afternoonStart && currentTimeInMinutes <= afternoonEnd) {
    // Afternoon progress (50-100%)
    progressMultiplier = 0.5 + ((currentTimeInMinutes - afternoonStart) / (afternoonEnd - afternoonStart)) * 0.5;
  } else if (currentTimeInMinutes > afternoonEnd) {
    // After work hours - 100% progress
    progressMultiplier = 1;
  }
  
  const totalTasks = currentSlots.reduce((sum, slot) => sum + slot.tasks.length, 0);
  const completedTasks = Math.floor(totalTasks * progressMultiplier);
  const inProgressTasks = Math.floor(totalTasks * Math.min(0.3, 1 - progressMultiplier));
  const pendingTasks = totalTasks - completedTasks - inProgressTasks;
  const completionRate = totalTasks > 0 ? Math.round(progressMultiplier * 100) : 0;

  const getLocationForDay = (day: number) => {
    if (day <= 8) return 'Bahir Dar';
    if (day <= 12) return 'Kombolcha';
    return 'Addis Ababa';
  };

  const getDayName = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const getMonthDay = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Modal helper functions
  const openModal = (day: number) => {
    setModalSelectedDay(day);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Get schedules for modal selected day
  const getSchedulesForDay = (day: number) => {
    const modalDate = new Date('2025-01-15');
    modalDate.setDate(modalDate.getDate() + day - 1);
    return schedules.filter(schedule => 
      schedule.scheduledDate.toDateString() === modalDate.toDateString()
    );
  };

  const getModalDate = (day: number) => {
    const modalDate = new Date('2025-01-15');
    modalDate.setDate(modalDate.getDate() + day - 1);
    return modalDate;
  };

  return (
    <>
      <div className="w-full h-[calc(100vh-4rem)] overflow-hidden flex">
        
        {/* Sidebar with Controls */}
      <div className="w-80 h-full overflow-y-auto bg-gray-50/50 border-r border-gray-200/50 p-4">
        <div className="space-y-4">
          
          {/* Day Selection - Clean Grid */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-gray-200/50 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-3 text-center">Project Days</h3>

            {/* Simplified Day Grid */}
            <div className="space-y-3">
              {/* Week 1 */}
              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Week 1 (Bahir Dar)</div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 7 }, (_, i) => {
                    const day = i + 1;
                    const isActive = day === currentDay;
                    const date = new Date('2025-01-15');
                    date.setDate(date.getDate() + i);
                    
                    return (
                      <div
                        key={day}
                        onClick={() => {
                          setCurrentDay(day);
                          openModal(day);
                        }}
                        className={`
                          p-2 rounded-lg text-center cursor-pointer transition-colors text-xs
                          ${isActive 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'bg-white text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 border border-gray-200'
                          }
                        `}
                      >
                        <div className="font-semibold">{day}</div>
                        <div className="text-xs opacity-75">{getDayName(date).slice(0, 2)}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Week 2 */}
              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Week 2+ (Multi-location)</div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 7 }, (_, i) => {
                    const day = i + 8;
                    const isActive = day === currentDay;
                    const date = new Date('2025-01-15');
                    date.setDate(date.getDate() + i + 7);
                    
                    return (
                      <div
                        key={day}
                        onClick={() => {
                          setCurrentDay(day);
                          openModal(day);
                        }}
                        className={`
                          p-2 rounded-lg text-center cursor-pointer transition-colors text-xs
                          ${isActive 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'bg-white text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 border border-gray-200'
                          }
                        `}
                      >
                        <div className="font-semibold">{day}</div>
                        <div className="text-xs opacity-75">{getDayName(date).slice(0, 2)}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Work Sessions - Simplified */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-gray-200/50 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-3 text-center">Work Sessions</h3>
            
            <div className="space-y-2">
              <button
                onClick={() => setActiveTimeSlot('morning')}
                className={`
                  w-full p-3 text-center transition-colors rounded-lg border
                  ${activeTimeSlot === 'morning'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 hover:text-gray-900 border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <div className="text-sm font-semibold">Morning</div>
                <div className="text-xs opacity-80">8:30 AM - 12:30 PM</div>
              </button>
              
              <button
                onClick={() => setActiveTimeSlot('afternoon')}
                className={`
                  w-full p-3 text-center transition-colors rounded-lg border
                  ${activeTimeSlot === 'afternoon'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-gray-600 hover:text-gray-900 border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <div className="text-sm font-semibold">Afternoon</div>
                <div className="text-xs opacity-80">1:30 PM - 5:30 PM</div>
              </button>
            </div>
          </div>
          
          {/* Day Status - Clean */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-gray-200/50 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-3 text-center">Day {currentDay} Status</h3>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="text-center p-2 bg-emerald-50 rounded-lg border border-emerald-200">
                <div className="text-lg font-bold text-emerald-600">{completedTasks}</div>
                <div className="text-xs text-emerald-800">Completed</div>
              </div>
              <div className="text-center p-2 bg-amber-50 rounded-lg border border-amber-200">
                <div className="text-lg font-bold text-amber-600">{inProgressTasks}</div>
                <div className="text-xs text-amber-800">Active</div>
              </div>
              <div className="text-center p-2 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-lg font-bold text-gray-600">{pendingTasks}</div>
                <div className="text-xs text-gray-700">Pending</div>
              </div>
              <div className="text-center p-2 bg-indigo-50 rounded-lg border border-indigo-200">
                <div className="text-lg font-bold text-indigo-600">{completionRate}%</div>
                <div className="text-xs text-indigo-800">Progress</div>
              </div>
            </div>
            
            {/* Day Progress Bar */}
            <div className="p-2 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-700">Overall Progress</span>
                <span className="text-sm font-bold text-gray-900">{completionRate}%</span>
              </div>
              <ProgressBar 
                value={completionRate} 
                variant="default" 
                showLabel={false}
                size="md"
              />
            </div>
          </div>
          
          {/* Project Overview - Simplified */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-gray-200/50 shadow-sm">
            <h3 className="text-sm font-bold text-gray-900 mb-3 text-center">Project Overview</h3>
            
            {/* Total Fleet - Clean */}
            <div className="text-center p-3 bg-indigo-50 rounded-lg border border-indigo-200">
              <div className="text-2xl font-bold text-indigo-600 mb-1">24</div>
              <div className="text-xs font-bold text-gray-900">Total Vehicles</div>
              <div className="text-xs text-gray-600 mt-1">GPS Installation Project</div>
            </div>
            
            {/* Location Summary - Simplified */}
            <div className="mt-3 space-y-1">
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span className="text-xs font-medium text-gray-700">Bahir Dar</span>
                <span className="text-xs font-bold text-gray-900">Days 1-8</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span className="text-xs font-medium text-gray-700">Kombolcha</span>
                <span className="text-xs font-bold text-gray-900">Days 9-12</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span className="text-xs font-medium text-gray-700">Addis Ababa</span>
                <span className="text-xs font-bold text-gray-900">Days 13-14</span>
              </div>
            </div>
          </div>

          {/* Task Categories - Simplified */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-gray-200/50 shadow-sm">
            <h3 className="text-xs font-bold text-gray-900 mb-2 text-center">Task Types</h3>
            <div className="space-y-1">
              {[
                { name: 'Installation', color: 'bg-blue-600' },
                { name: 'Configuration', color: 'bg-purple-600' },
                { name: 'Validation', color: 'bg-teal-600' },
                { name: 'Break', color: 'bg-amber-500' }
              ].map((task) => (
                <div key={task.name} className="flex items-center gap-2 p-1.5 bg-gray-50 rounded">
                  <div className={`w-2.5 h-2.5 ${task.color} rounded-full`}></div>
                  <span className="text-xs font-medium text-gray-700">{task.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Current Time - Simplified */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-gray-200/50 shadow-sm">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-2">
                <Clock className="w-3 h-3 text-gray-600" />
                <span className="text-xs font-semibold text-gray-900">Current Time</span>
              </div>
              <div className="p-2 bg-gray-100 rounded-lg border border-gray-200">
                <div className="text-lg font-bold text-gray-900">{formatTime(currentTime)}</div>
              </div>
              
              {/* Work Day Progress */}
              <div className="mt-2 p-2 bg-indigo-50 rounded-lg border border-indigo-200">
                <div className="text-xs font-medium text-indigo-900 mb-1">Work Day Progress</div>
                <ProgressBar 
                  value={Math.max(0, Math.min(100, Math.round(((currentTimeInMinutes - workDayStart) / (workDayEnd - workDayStart)) * 100)))} 
                  variant="default" 
                  showLabel={false}
                  size="sm"
                />
                <div className="text-xs text-indigo-700 mt-1">
                  {Math.max(0, Math.min(100, Math.round(((currentTimeInMinutes - workDayStart) / (workDayEnd - workDayStart)) * 100)))}%
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Main Content Area - Full Remaining Width */}
      <div className="flex-1 h-full overflow-hidden p-4">
        
        {/* Clean Header */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Activity className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Live Progress Tracking</h1>
                <p className="text-gray-600 text-sm">Real-time installation monitoring</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                <Clock className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-semibold text-gray-900">{formatTime(currentTime)}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-emerald-100 rounded-lg">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-emerald-700">LIVE</span>
              </div>
            </div>
          </div>
          
          {/* Simplified Day Navigation */}
          <div className="flex items-center justify-between mt-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
                disabled={currentDay === 1}
                className="p-2 bg-white text-gray-600 hover:text-gray-900 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <button 
                onClick={() => openModal(currentDay)}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
              >
                <Calendar className="w-4 h-4 text-gray-600" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Day {currentDay} - {getDayName(currentDate)}, {getMonthDay(currentDate)}
                  </div>
                  <div className="text-xs text-gray-600">
                    {getLocationForDay(currentDay)} • Click for details
                  </div>
                </div>
              </button>
              
              <button 
                onClick={() => setCurrentDay(Math.min(14, currentDay + 1))}
                disabled={currentDay === 14}
                className="p-2 bg-white text-gray-600 hover:text-gray-900 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-600">Progress:</span>
              <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg">
                <span className="text-sm font-bold">{completionRate}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content - Single Row for Timeline */}
        <div className="h-[calc(100%-140px)]">
          {/* Schedule Timeline - Full Page */}
          <div className="h-full">
            <ScheduleTimeline 
              currentDay={currentDay}
              currentDate={currentDate}
              schedules={todaySchedule}
              currentTime={currentTime}
            />
          </div>
        </div>
      </div>
      </div>
      
      {/* Vehicle Schedule Modal */}
      <VehicleScheduleModal
        isOpen={isModalOpen}
        onClose={closeModal}
        selectedDay={modalSelectedDay}
        currentDate={getModalDate(modalSelectedDay)}
        schedules={getSchedulesForDay(modalSelectedDay)}
        currentTime={currentTime}
      />
    </>
  );
};
