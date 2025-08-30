import React, { useMemo } from 'react';
import { Filter, CheckCircle2, Clock, AlertCircle, Circle, Flag, Users, MapPin, Activity } from 'lucide-react';
import { ViewMode } from '../types';
import { vehicles, teamMembers, calculateLocationStats } from '../data/vehicles';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';

interface SidebarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  filterStatus: string;
  onFilterStatusChange: (status: string) => void;
  filterPriority: string;
  onFilterPriorityChange: (priority: string) => void;
  filterLocation: string;
  onFilterLocationChange: (location: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  filterStatus,
  onFilterStatusChange,
  filterPriority,
  onFilterPriorityChange,
  filterLocation,
  onFilterLocationChange
}) => {
  const locations = useMemo(() => {
    return ['all', ...Array.from(new Set(vehicles.map(v => v.location)))];
  }, []);

  const locationStats = useMemo(() => calculateLocationStats(vehicles), []);

  const statusOptions = [
    { id: 'all', label: 'All', icon: Circle, color: 'text-gray-500' },
    { id: 'pending', label: 'Pending', icon: Clock, color: 'text-amber-600' },
    { id: 'in-progress', label: 'Active', icon: AlertCircle, color: 'text-blue-600' },
    { id: 'completed', label: 'Done', icon: CheckCircle2, color: 'text-emerald-600' }
  ];

  const priorityOptions = [
    { id: 'all', label: 'All Priorities', icon: Flag, color: 'text-gray-500' },
    { id: 'high', label: 'High', icon: Flag, color: 'text-red-600' },
    { id: 'medium', label: 'Medium', icon: Flag, color: 'text-amber-600' },
    { id: 'low', label: 'Low', icon: Flag, color: 'text-emerald-600' }
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-72 glass border-r border-gray-200/50 overflow-y-auto shadow-medium animate-slide-in-left">
      <div className="p-6 space-y-8">
        {/* Live Status - Only show for live-progress view */}
        {currentView === 'live-progress' && (
          <Card padding="md" className="animate-scale-in">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Live Status</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-200/50">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-emerald-900">Team A</span>
                </div>
                <Badge variant="success" size="sm">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200/50">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">In Progress</span>
                </div>
                <Badge variant="info" size="sm">2</Badge>
              </div>
            </div>
          </Card>
        )}
        
        {/* Project Overview */}
        <Card padding="md" className="animate-scale-in">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4">Overview</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-200/50">
              <div className="text-2xl font-bold text-indigo-600">{vehicles.length}</div>
              <div className="text-xs text-indigo-700 font-medium">Vehicles</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-200/50">
              <div className="text-2xl font-bold text-emerald-600">{vehicles.filter(v => v.status === 'completed').length}</div>
              <div className="text-xs text-emerald-700 font-medium">Complete</div>
            </div>
          </div>
        </Card>

        {/* Status Filters */}
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Status</h3>
          </div>
          <div className="space-y-1">
            {statusOptions.map(({ id, label, icon: Icon, color }) => (
              <button
                key={id}
                onClick={() => onFilterStatusChange(id)}
                className={`
                  w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 ease-out
                  ${filterStatus === id
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${color}`} />
                  <span>{label}</span>
                </div>
                {id !== 'all' && (
                  <Badge variant="default" size="sm">
                    {id === 'pending' ? '20' : id === 'in-progress' ? '3' : '1'}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Priority Filters */}
        <div className="space-y-4 animate-fade-in">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Priority</h3>
          <div className="space-y-1">
            {priorityOptions.map(({ id, label, icon: Icon, color }) => (
              <button
                key={id}
                onClick={() => onFilterPriorityChange(id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 ease-out
                  ${filterPriority === id
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                <Icon className={`w-4 h-4 ${color}`} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Location Filters */}
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Location</h3>
          </div>
          <div className="space-y-1">
            {locations.map((location) => (
              <button
                key={location}
                onClick={() => onFilterLocationChange(location)}
                className={`
                  w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 ease-out
                  ${filterLocation === location
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{location === 'all' ? 'All Locations' : location}</span>
                </div>
                {location !== 'all' && locationStats[location] && (
                  <Badge variant="default" size="sm">
                    {locationStats[location].total}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Team</h3>
          </div>
          <div className="space-y-2">
            {teamMembers.slice(0, 5).map((member) => (
              <div key={member.id} className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-all duration-200 ease-out">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white text-xs font-semibold shadow-soft">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{member.name}</div>
                    <div className="text-xs text-gray-500">{member.role}</div>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${
                  member.workload > 80 ? 'bg-red-500' :
                  member.workload > 60 ? 'bg-amber-500' :
                  'bg-emerald-500'
                }`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Progress */}
        <div className="space-y-4 animate-fade-in">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Regional Progress</h3>
          <div className="space-y-3">
            {Object.entries(locationStats).map(([location, stats]) => (
              <Card key={location} padding="sm" hover className="cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-semibold shadow-soft">
                    {location.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{location}</div>
                    <div className="text-xs text-gray-500">
                      {stats.completed}/{stats.total} complete
                    </div>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${(stats.completed / stats.total) * 100}%` }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};