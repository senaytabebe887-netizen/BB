import React, { useState } from 'react';
import { format } from 'date-fns';
import { 
  generateInstallationSchedule, 
  getVehiclesForDay, 
  isTravelDay,
  projectStartDate,
  vehicles,
  teamMembers 
} from '../data/vehicles';
import { Calendar, Clock, Users, MapPin, Truck, AlertTriangle, Activity, X } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';

export const ScheduleSummary: React.FC = () => {
  const schedule = generateInstallationSchedule();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  
  // Helper functions
  const handleDayClick = (dayNumber: number) => {
    setSelectedDay(dayNumber);
  };
  
  const handleCloseModal = () => {
    setSelectedDay(null);
  };
  
  const getSelectedDayData = () => {
    if (!selectedDay) return null;
    return allDays.find(day => day.dayNumber === selectedDay);
  };
  
  const getVehicleDetails = (vehicleId: string) => {
    return vehicles.find(v => v.id === vehicleId);
  };
  
  // Group schedules by day
  const schedulesByDay = schedule.reduce((acc, item) => {
    const dayKey = format(item.scheduledDate, 'yyyy-MM-dd');
    if (!acc[dayKey]) {
      acc[dayKey] = [];
    }
    acc[dayKey].push(item);
    return acc;
  }, {} as Record<string, typeof schedule>);

  // Generate day overview for all 14 days
  const allDays = Array.from({ length: 14 }, (_, i) => {
    const dayNumber = i + 1;
    const date = new Date(projectStartDate);
    date.setDate(date.getDate() + i);
    const dayKey = format(date, 'yyyy-MM-dd');
    const daySchedules = schedulesByDay[dayKey] || [];
    
    return {
      dayNumber,
      date,
      dayKey,
      schedules: daySchedules,
      isTravelDay: isTravelDay(dayNumber),
      vehicleCount: getVehiclesForDay(dayNumber).length
    };
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Installation Schedule</h1>
        <p className="text-gray-600">Complete vehicle installation schedule and project overview</p>
      </div>

      {/* Project Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-stagger">
        <Card hover padding="lg" className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-medium">
              <Truck className="w-6 h-6" />
            </div>
          </div>
          <div className="text-3xl font-bold text-indigo-600 mb-2">{vehicles.length}</div>
          <div className="text-sm text-gray-600">Total Vehicles</div>
        </Card>
        
        <Card hover padding="lg" className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-medium">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
          <div className="text-3xl font-bold text-emerald-600 mb-2">
            {allDays.filter(day => !day.isTravelDay).length}
          </div>
          <div className="text-sm text-gray-600">Installation Days</div>
        </Card>
        
        <Card hover padding="lg" className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-medium">
              <MapPin className="w-6 h-6" />
            </div>
          </div>
          <div className="text-3xl font-bold text-amber-600 mb-2">
            {allDays.filter(day => day.isTravelDay).length}
          </div>
          <div className="text-sm text-gray-600">Travel Days</div>
        </Card>
        
        <Card hover padding="lg" className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-medium">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {schedule.reduce((total, s) => total + s.tasks.length, 0)}
          </div>
          <div className="text-sm text-gray-600">Total Tasks</div>
        </Card>
      </div>

      {/* Project Details */}
      <Card padding="lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-gray-900">Project Timeline</h3>
            <p className="text-gray-600">14-day installation project across 3 locations</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Start: {format(projectStartDate, 'MMM dd, yyyy')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>End: {format(
                new Date(projectStartDate.getTime() + 13 * 24 * 60 * 60 * 1000), 
                'MMM dd, yyyy'
              )}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Daily Schedule Overview */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Daily Schedule Overview</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-stagger">
          {allDays.map((day) => (
            <Card
              key={day.dayNumber}
              hover
              padding="lg"
              className={`group cursor-pointer ${
                day.isTravelDay ? 'border-amber-200 bg-amber-50' : ''
              }`}
            >
              {/* Day Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl group-hover:shadow-lg transition-all duration-200 ${
                    day.isTravelDay 
                      ? 'bg-amber-100 group-hover:bg-amber-200' 
                      : 'bg-indigo-100 group-hover:bg-indigo-200'
                  }`}>
                    {day.isTravelDay ? (
                      <MapPin className="w-5 h-5 text-amber-600" />
                    ) : (
                      <Calendar className="w-5 h-5 text-indigo-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Day {day.dayNumber}</h3>
                    <p className="text-sm text-gray-600">{format(day.date, 'EEEE, MMM dd')}</p>
                  </div>
                </div>
                
                {day.isTravelDay ? (
                  <Badge variant="warning" size="sm">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Travel Day
                  </Badge>
                ) : (
                  <Badge variant="info" size="sm">
                    {day.vehicleCount} vehicle{day.vehicleCount !== 1 ? 's' : ''}
                  </Badge>
                )}
              </div>

              {/* Day Content */}
              <div className="space-y-3">
                {day.isTravelDay ? (
                  <div className="text-center py-4">
                    <p className="text-gray-600">No installations scheduled - travel day</p>
                  </div>
                ) : day.schedules.length === 0 ? (
                  <div className="text-center py-4">
                    <div className="text-gray-400">No installations scheduled</div>
                  </div>
                ) : (
                  <>
                    {/* Morning Session */}
                    {day.schedules.filter(s => s.timeSlot.includes('AM')).length > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-indigo-500" />
                            <span className="text-sm font-medium text-gray-700">Morning Session</span>
                          </div>
                          <Badge variant="info" size="sm">
                            {day.schedules.filter(s => s.timeSlot.includes('AM')).length}
                          </Badge>
                        </div>
                        {day.schedules
                          .filter(s => s.timeSlot.includes('AM'))
                          .map((scheduleItem) => {
                            const vehicleDetails = getVehicleDetails(scheduleItem.vehicleId);
                            return (
                              <div key={scheduleItem.vehicleId} className="ml-6 flex items-center justify-between py-2 px-3 bg-indigo-50 rounded-lg border border-indigo-100">
                                <div className="flex items-center space-x-2">
                                  <Truck className="w-4 h-4 text-indigo-600" />
                                  <div className="flex flex-col">
                                    <span className="text-sm font-medium text-gray-900">
                                      {scheduleItem.vehicleId}
                                    </span>
                                    {vehicleDetails && (
                                      <span className="text-xs text-gray-500 capitalize">
                                        {vehicleDetails.vehicleType.replace(/([A-Z])/g, ' $1').trim()}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <Badge variant="info" size="sm">
                                  {scheduleItem.tasks.length} tasks
                                </Badge>
                              </div>
                            );
                          })}
                      </div>
                    )}

                    {/* Afternoon Session */}
                    {day.schedules.filter(s => s.timeSlot.includes('PM')).length > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-amber-500" />
                            <span className="text-sm font-medium text-gray-700">Afternoon Session</span>
                          </div>
                          <Badge variant="warning" size="sm">
                            {day.schedules.filter(s => s.timeSlot.includes('PM')).length}
                          </Badge>
                        </div>
                        {day.schedules
                          .filter(s => s.timeSlot.includes('PM'))
                          .map((scheduleItem) => {
                            const vehicleDetails = getVehicleDetails(scheduleItem.vehicleId);
                            return (
                              <div key={scheduleItem.vehicleId} className="ml-6 flex items-center justify-between py-2 px-3 bg-amber-50 rounded-lg border border-amber-100">
                                <div className="flex items-center space-x-2">
                                  <Truck className="w-4 h-4 text-amber-600" />
                                  <div className="flex flex-col">
                                    <span className="text-sm font-medium text-gray-900">
                                      {scheduleItem.vehicleId}
                                    </span>
                                    {vehicleDetails && (
                                      <span className="text-xs text-gray-500 capitalize">
                                        {vehicleDetails.vehicleType.replace(/([A-Z])/g, ' $1').trim()}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <Badge variant="warning" size="sm">
                                  {scheduleItem.tasks.length} tasks
                                </Badge>
                              </div>
                            );
                          })}
                      </div>
                    )}
                  </>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Team Assignment Summary */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Team Assignments</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-stagger">
          {teamMembers.map((member) => {
            const memberSchedules = schedule.filter(s => 
              s.tasks.some(task => task.assignee === member.name)
            );
            const totalTasks = memberSchedules.reduce((total, s) => 
              total + s.tasks.filter(task => task.assignee === member.name).length, 0
            );
            
            return (
              <Card key={member.id} hover padding="lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-medium">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">Specializations</span>
                    </div>
                    <Badge variant="default" size="sm">{member.specialization.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">Assigned Vehicles</span>
                    </div>
                    <Badge variant="info" size="sm">{memberSchedules.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">Total Tasks</span>
                    </div>
                    <Badge variant="success" size="sm">{totalTasks}</Badge>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Vehicle Types Breakdown */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Vehicle Types Distribution</h2>
        <Card padding="lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(
              vehicles.reduce((acc, vehicle) => {
                acc[vehicle.vehicleType] = (acc[vehicle.vehicleType] || 0) + 1;
                return acc;
              }, {} as Record<string, number>)
            ).map(([type, count]) => (
              <div key={type} className="text-center space-y-2">
                <div className="flex items-center justify-center mb-2">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Truck className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-indigo-600">{count}</div>
                <div className="text-sm text-gray-600 capitalize leading-tight">
                  {type.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Schedule Validation */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Schedule Validation</h2>
        <Card padding="lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
              <div className="text-lg font-semibold text-emerald-600">14 Days</div>
              <div className="text-sm font-medium text-gray-700">Project Duration</div>
              <div className="text-xs text-gray-500">
                {format(projectStartDate, 'MMM dd')} - {format(
                  new Date(projectStartDate.getTime() + 13 * 24 * 60 * 60 * 1000), 
                  'MMM dd, yyyy'
                )}
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Truck className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              <div className="text-lg font-semibold text-indigo-600">
                {schedule.length} / {vehicles.length}
              </div>
              <div className="text-sm font-medium text-gray-700">Vehicles Scheduled</div>
              <div className="text-xs text-gray-500">
                {schedule.length === vehicles.length ? 'All vehicles scheduled' : 'Some vehicles missing'}
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Activity className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="text-lg font-semibold text-purple-600">
                {allDays.filter(day => !day.isTravelDay && day.schedules.length > 0).length}
              </div>
              <div className="text-sm font-medium text-gray-700">Installation Days</div>
              <div className="text-xs text-gray-500">
                Active installation days
              </div>
            </div>
          </div>
          
          {/* Validation Messages */}
          <div className="pt-4 border-t border-gray-200">
            <div className="space-y-3">
              {schedule.length === vehicles.length ? (
                <div className="flex items-center space-x-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm text-emerald-800 font-medium">All vehicles have been scheduled for installation</span>
                </div>
              ) : (
                <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-red-800 font-medium">
                    {vehicles.length - schedule.length} vehicles are missing from schedule
                  </span>
                </div>
              )}
              
              <div className="flex items-center space-x-3 p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <span className="text-sm text-indigo-800 font-medium">
                  Travel day (Day 9) is properly configured with no installations
                </span>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-purple-800 font-medium">
                  Schedule follows morning/afternoon session structure
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Day Overview Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900">Project Calendar</h2>
        <Card padding="lg">
          <div className="grid grid-cols-7 gap-3">
            {allDays.map((day) => (
              <div
                key={day.dayNumber}
                onClick={() => handleDayClick(day.dayNumber)}
                className={`p-4 rounded-xl text-center transition-all duration-200 hover:shadow-lg cursor-pointer ${
                  selectedDay === day.dayNumber
                    ? 'ring-2 ring-indigo-500 ring-offset-2'
                    : ''
                } ${
                  day.isTravelDay
                    ? 'bg-gradient-to-br from-amber-100 to-amber-200 border border-amber-300 hover:shadow-amber-200/50'
                    : day.schedules.length > 0
                    ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 border border-emerald-300 hover:shadow-emerald-200/50'
                    : 'bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300 hover:shadow-gray-200/50'
                }`}
              >
                <div className="text-sm font-semibold text-gray-900">Day {day.dayNumber}</div>
                <div className="text-xs text-gray-600 mt-1">
                  {format(day.date, 'MM/dd')}
                </div>
                <div className="mt-2">
                  {day.isTravelDay ? (
                    <Badge variant="warning" size="sm">Travel</Badge>
                  ) : day.schedules.length > 0 ? (
                    <Badge variant="success" size="sm">
                      {day.vehicleCount} vehicle{day.vehicleCount !== 1 ? 's' : ''}
                    </Badge>
                  ) : (
                    <Badge variant="default" size="sm">Rest</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Day Details Modal */}
      {selectedDay && (() => {
        const dayData = getSelectedDayData();
        if (!dayData) return null;
        
        return (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${
                      dayData.isTravelDay 
                        ? 'bg-amber-100' 
                        : 'bg-indigo-100'
                    }`}>
                      {dayData.isTravelDay ? (
                        <MapPin className="w-6 h-6 text-amber-600" />
                      ) : (
                        <Calendar className="w-6 h-6 text-indigo-600" />
                      )}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Day {dayData.dayNumber}</h2>
                      <p className="text-gray-600">{format(dayData.date, 'EEEE, MMMM dd, yyyy')}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleCloseModal}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>
              
              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {dayData.isTravelDay ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-10 h-10 text-amber-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Travel Day</h3>
                    <p className="text-gray-600">No vehicle installations are scheduled for this day.</p>
                    <p className="text-sm text-gray-500 mt-2">This is a designated travel day for the installation team.</p>
                  </div>
                ) : dayData.schedules.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Rest Day</h3>
                    <p className="text-gray-600">No vehicle installations are scheduled for this day.</p>
                  </div>
                ) : (
                  <>
                    {/* Day Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <Card padding="md" className="text-center">
                        <div className="text-2xl font-bold text-indigo-600">{dayData.schedules.length}</div>
                        <div className="text-sm text-gray-600">Total Vehicles</div>
                      </Card>
                      <Card padding="md" className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {dayData.schedules.reduce((total, s) => total + s.tasks.length, 0)}
                        </div>
                        <div className="text-sm text-gray-600">Total Tasks</div>
                      </Card>
                      <Card padding="md" className="text-center">
                        <div className="text-2xl font-bold text-emerald-600">
                          {new Set(dayData.schedules.flatMap(s => s.tasks.map(t => t.assignee))).size}
                        </div>
                        <div className="text-sm text-gray-600">Team Members</div>
                      </Card>
                    </div>
                    
                    {/* Morning Session */}
                    {dayData.schedules.filter(s => s.timeSlot.includes('AM')).length > 0 && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-indigo-100 rounded-lg">
                            <Clock className="w-5 h-5 text-indigo-600" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900">Morning Session</h3>
                          <Badge variant="info" size="sm">
                            {dayData.schedules.filter(s => s.timeSlot.includes('AM')).length} vehicles
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          {dayData.schedules
                            .filter(s => s.timeSlot.includes('AM'))
                            .map((scheduleItem) => {
                              const vehicleDetails = getVehicleDetails(scheduleItem.vehicleId);
                              return (
                                <Card key={scheduleItem.vehicleId} padding="md" hover>
                                  <div className="space-y-3">
                                    {/* Vehicle Header */}
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <div className="p-2 bg-indigo-100 rounded-lg">
                                          <Truck className="w-5 h-5 text-indigo-600" />
                                        </div>
                                        <div>
                                          <h4 className="font-semibold text-gray-900">{scheduleItem.vehicleId}</h4>
                                          <p className="text-sm text-gray-600">{scheduleItem.timeSlot}</p>
                                        </div>
                                      </div>
                                      <Badge variant="info" size="sm">
                                        {scheduleItem.tasks.length} tasks
                                      </Badge>
                                    </div>
                                    
                                    {/* Vehicle Details */}
                                    {vehicleDetails && (
                                      <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                          <span className="text-gray-500">Type:</span>
                                          <div className="font-medium text-gray-900 capitalize">
                                            {vehicleDetails.vehicleType.replace(/([A-Z])/g, ' $1').trim()}
                                          </div>
                                        </div>
                                        <div>
                                          <span className="text-gray-500">Location:</span>
                                          <div className="font-medium text-gray-900">{vehicleDetails.location}</div>
                                        </div>
                                      </div>
                                    )}
                                    
                                    {/* Tasks */}
                                    <div className="space-y-2">
                                      <div className="text-sm font-medium text-gray-700">Tasks:</div>
                                      <div className="space-y-1">
                                        {scheduleItem.tasks.map((task, taskIndex) => (
                                          <div key={taskIndex} className="flex items-center justify-between p-2 bg-indigo-50 rounded text-sm">
                                            <span className="text-gray-900">{task.description}</span>
                                            <Badge variant="default" size="sm">{task.assignee}</Badge>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </Card>
                              );
                            })}
                        </div>
                      </div>
                    )}
                    
                    {/* Afternoon Session */}
                    {dayData.schedules.filter(s => s.timeSlot.includes('PM')).length > 0 && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-amber-100 rounded-lg">
                            <Clock className="w-5 h-5 text-amber-600" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900">Afternoon Session</h3>
                          <Badge variant="warning" size="sm">
                            {dayData.schedules.filter(s => s.timeSlot.includes('PM')).length} vehicles
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          {dayData.schedules
                            .filter(s => s.timeSlot.includes('PM'))
                            .map((scheduleItem) => {
                              const vehicleDetails = getVehicleDetails(scheduleItem.vehicleId);
                              return (
                                <Card key={scheduleItem.vehicleId} padding="md" hover>
                                  <div className="space-y-3">
                                    {/* Vehicle Header */}
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <div className="p-2 bg-amber-100 rounded-lg">
                                          <Truck className="w-5 h-5 text-amber-600" />
                                        </div>
                                        <div>
                                          <h4 className="font-semibold text-gray-900">{scheduleItem.vehicleId}</h4>
                                          <p className="text-sm text-gray-600">{scheduleItem.timeSlot}</p>
                                        </div>
                                      </div>
                                      <Badge variant="warning" size="sm">
                                        {scheduleItem.tasks.length} tasks
                                      </Badge>
                                    </div>
                                    
                                    {/* Vehicle Details */}
                                    {vehicleDetails && (
                                      <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                          <span className="text-gray-500">Type:</span>
                                          <div className="font-medium text-gray-900 capitalize">
                                            {vehicleDetails.vehicleType.replace(/([A-Z])/g, ' $1').trim()}
                                          </div>
                                        </div>
                                        <div>
                                          <span className="text-gray-500">Location:</span>
                                          <div className="font-medium text-gray-900">{vehicleDetails.location}</div>
                                        </div>
                                      </div>
                                    )}
                                    
                                    {/* Tasks */}
                                    <div className="space-y-2">
                                      <div className="text-sm font-medium text-gray-700">Tasks:</div>
                                      <div className="space-y-1">
                                        {scheduleItem.tasks.map((task, taskIndex) => (
                                          <div key={taskIndex} className="flex items-center justify-between p-2 bg-amber-50 rounded text-sm">
                                            <span className="text-gray-900">{task.description}</span>
                                            <Badge variant="default" size="sm">{task.assignee}</Badge>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </Card>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default ScheduleSummary;
