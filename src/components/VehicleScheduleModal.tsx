import React, { useEffect } from 'react';
import { X, Calendar, Clock, Users, CheckCircle, AlertCircle, Circle, Truck, Wrench, Fuel, Settings, FileText, Shield } from 'lucide-react';
import { InstallationSchedule } from '../data/vehicles';
import { BadgeVariant } from '../types';
import { Badge } from './ui/Badge';
import { ProgressBar } from './ui/ProgressBar';

interface VehicleScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDay: number;
  currentDate: Date;
  schedules: InstallationSchedule[];
  currentTime: Date;
}

export const VehicleScheduleModal: React.FC<VehicleScheduleModalProps> = ({
  isOpen,
  onClose,
  selectedDay,
  currentDate,
  schedules,
  currentTime
}) => {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getLocationForDay = (day: number) => {
    if (day <= 8) return 'Bahir Dar';
    if (day <= 12) return 'Kombolcha';
    return 'Addis Ababa';
  };

  const getDayName = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  const getMonthDay = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  // Calculate progress based on current time
  const currentTimeInMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();
  const workStart = 8.5 * 60; // 8:30 AM
  const workEnd = 17.5 * 60;  // 5:30 PM


  // Helper function to get team lead from tasks
  const getTeamLead = (schedule: InstallationSchedule): string => {
    const gpsTask = schedule.tasks.find(t => t.category === 'GPS Installation');
    return gpsTask?.assignee || 'Team Lead';
  };

  // Group schedules by time slot
  const morningSchedules = schedules.filter(s => s.timeSlot.includes('AM'));
  const afternoonSchedules = schedules.filter(s => s.timeSlot.includes('PM'));

  const getTaskIcon = (taskType: string) => {
    const icons: Record<string, React.ReactNode> = {
      'GPS Installation': <Truck className="w-4 h-4" />,
      'Fuel Level Sensor': <Fuel className="w-4 h-4" />,
      'System Configuration': <Settings className="w-4 h-4" />,
      'Testing & Validation': <Wrench className="w-4 h-4" />,
      'Documentation': <FileText className="w-4 h-4" />,
      'Quality Check': <Shield className="w-4 h-4" />
    };
    return icons[taskType] || <Circle className="w-4 h-4" />;
  };

  const getTaskStatus = (schedule: InstallationSchedule) => {
    // Simulate realistic status based on time and day
    const isCurrentDay = selectedDay === 1; // Assuming current day is day 1 for demo
    
    if (!isCurrentDay || currentTimeInMinutes < workStart) {
      return 'pending';
    } else if (currentTimeInMinutes > workEnd) {
      return 'completed';
    } else {
      // During work hours, some tasks are in progress
      const random = Math.random();
      if (random < 0.6) return 'completed';
      if (random < 0.8) return 'in-progress';
      return 'pending';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'warning';
      case 'pending': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in-progress': return <AlertCircle className="w-4 h-4 text-amber-600" />;
      case 'pending': return <Circle className="w-4 h-4 text-gray-400" />;
      default: return <Circle className="w-4 h-4 text-gray-400" />;
    }
  };

  const calculateScheduleProgress = (schedule: InstallationSchedule) => {
    const status = getTaskStatus(schedule);
    if (status === 'completed') return 100;
    if (status === 'in-progress') return Math.floor(Math.random() * 60) + 20; // 20-80%
    return 0;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative z-10 w-full max-w-6xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl mx-4">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-700 p-6 text-white">
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  Day {selectedDay} Schedule
                </h2>
                <p className="text-blue-100 text-sm mt-1">
                  {getDayName(currentDate)}, {getMonthDay(currentDate)} • {getLocationForDay(selectedDay)}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {schedules.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Schedules Found</h3>
              <p className="text-gray-600">No vehicle installations are scheduled for Day {selectedDay}.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Morning Session */}
              {morningSchedules.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Morning Session</h3>
                      <p className="text-sm text-gray-600">8:30 AM - 12:30 PM</p>
                    </div>
                    <div className="ml-auto">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        {morningSchedules.length} vehicles
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {morningSchedules.map((schedule) => {
                      const status = getTaskStatus(schedule);
                      const progress = calculateScheduleProgress(schedule);
                      
                      return (
                        <div key={schedule.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                          {/* Vehicle Header */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-indigo-100 rounded-lg">
                                <Truck className="w-5 h-5 text-indigo-600" />
                              </div>
                              <div>
                                <h4 className="font-bold text-gray-900">{schedule.vehicleId}</h4>
                                <p className="text-sm text-gray-600">{schedule.timeSlot}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(status)}
                              <Badge variant={getStatusColor(status) as BadgeVariant}>
                                {status.replace('-', ' ')}
                              </Badge>
                            </div>
                          </div>
                          
                          {/* Team */}
                          <div className="flex items-center gap-2 mb-3 p-2 bg-white rounded-lg">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-700">
                              Team: {getTeamLead(schedule)}
                            </span>
                          </div>
                          
                          {/* Progress */}
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold text-gray-700">Progress</span>
                              <span className="text-sm font-bold text-gray-900">{progress}%</span>
                            </div>
                            <ProgressBar 
                              value={progress} 
                              variant={status === 'completed' ? 'success' : status === 'in-progress' ? 'warning' : 'secondary'} 
                              showLabel={false}
                              size="md"
                            />
                          </div>
                          
                          {/* Tasks */}
                          <div className="space-y-2">
                            <h5 className="text-sm font-semibold text-gray-700">Tasks ({schedule.tasks.length})</h5>
                            <div className="space-y-1">
                              {schedule.tasks.map((task, index) => {
                                const taskProgress = index < schedule.tasks.length * (progress / 100) ? 'completed' : 
                                                   index === Math.floor(schedule.tasks.length * (progress / 100)) && status === 'in-progress' ? 'in-progress' : 'pending';
                                
                                return (
                                  <div key={index} className="flex items-center gap-2 p-2 bg-white rounded text-sm">
                                    {getTaskIcon(task.category)}
                                    <span className="flex-1">{task.category}</span>
                                    <div className="flex items-center gap-1">
                                      {getStatusIcon(taskProgress)}
                                      <span className={`text-xs font-medium ${
                                        taskProgress === 'completed' ? 'text-green-600' :
                                        taskProgress === 'in-progress' ? 'text-amber-600' : 'text-gray-500'
                                      }`}>
                                        {taskProgress === 'completed' ? 'Done' : 
                                         taskProgress === 'in-progress' ? 'Active' : 'Pending'}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              
              {/* Afternoon Session */}
              {afternoonSchedules.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <Clock className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Afternoon Session</h3>
                      <p className="text-sm text-gray-600">1:30 PM - 5:30 PM</p>
                    </div>
                    <div className="ml-auto">
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                        {afternoonSchedules.length} vehicles
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {afternoonSchedules.map((schedule) => {
                      const status = getTaskStatus(schedule);
                      const progress = calculateScheduleProgress(schedule);
                      
                      return (
                        <div key={schedule.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                          {/* Vehicle Header */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-emerald-100 rounded-lg">
                                <Truck className="w-5 h-5 text-emerald-600" />
                              </div>
                              <div>
                                <h4 className="font-bold text-gray-900">{schedule.vehicleId}</h4>
                                <p className="text-sm text-gray-600">{schedule.timeSlot}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(status)}
                              <Badge variant={getStatusColor(status) as BadgeVariant}>
                                {status.replace('-', ' ')}
                              </Badge>
                            </div>
                          </div>
                          
                          {/* Team */}
                          <div className="flex items-center gap-2 mb-3 p-2 bg-white rounded-lg">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-700">
                              Team: {getTeamLead(schedule)}
                            </span>
                          </div>
                          
                          {/* Progress */}
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold text-gray-700">Progress</span>
                              <span className="text-sm font-bold text-gray-900">{progress}%</span>
                            </div>
                            <ProgressBar 
                              value={progress} 
                              variant={status === 'completed' ? 'success' : status === 'in-progress' ? 'warning' : 'secondary'} 
                              showLabel={false}
                              size="md"
                            />
                          </div>
                          
                          {/* Tasks */}
                          <div className="space-y-2">
                            <h5 className="text-sm font-semibold text-gray-700">Tasks ({schedule.tasks.length})</h5>
                            <div className="space-y-1">
                              {schedule.tasks.map((task, index) => {
                                const taskProgress = index < schedule.tasks.length * (progress / 100) ? 'completed' : 
                                                   index === Math.floor(schedule.tasks.length * (progress / 100)) && status === 'in-progress' ? 'in-progress' : 'pending';
                                
                                return (
                                  <div key={index} className="flex items-center gap-2 p-2 bg-white rounded text-sm">
                                    {getTaskIcon(task.category)}
                                    <span className="flex-1">{task.category}</span>
                                    <div className="flex items-center gap-1">
                                      {getStatusIcon(taskProgress)}
                                      <span className={`text-xs font-medium ${
                                        taskProgress === 'completed' ? 'text-green-600' :
                                        taskProgress === 'in-progress' ? 'text-amber-600' : 'text-gray-500'
                                      }`}>
                                        {taskProgress === 'completed' ? 'Done' : 
                                         taskProgress === 'in-progress' ? 'Active' : 'Pending'}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              
              {/* Summary Stats */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Day {selectedDay} Summary</h3>
                
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">{schedules.length}</div>
                    <div className="text-sm font-semibold text-gray-700">Total Vehicles</div>
                  </div>
                  
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {schedules.filter(s => getTaskStatus(s) === 'completed').length}
                    </div>
                    <div className="text-sm font-semibold text-gray-700">Completed</div>
                  </div>
                  
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-amber-600">
                      {schedules.filter(s => getTaskStatus(s) === 'in-progress').length}
                    </div>
                    <div className="text-sm font-semibold text-gray-700">In Progress</div>
                  </div>
                  
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">
                      {schedules.filter(s => getTaskStatus(s) === 'pending').length}
                    </div>
                    <div className="text-sm font-semibold text-gray-700">Pending</div>
                  </div>
                </div>
                
                {/* Overall Progress */}
                <div className="mt-4 p-4 bg-white rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Overall Day Progress</span>
                    <span className="text-lg font-bold text-gray-900">
                      {Math.round((schedules.filter(s => getTaskStatus(s) === 'completed').length / schedules.length) * 100)}%
                    </span>
                  </div>
                  <ProgressBar 
                    value={Math.round((schedules.filter(s => getTaskStatus(s) === 'completed').length / schedules.length) * 100)} 
                    variant="default" 
                    showLabel={false}
                    size="lg"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
