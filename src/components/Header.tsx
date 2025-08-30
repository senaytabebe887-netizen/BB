import React from 'react';
import { Search, Plus, Bell, Settings, User, Calendar, Car, Activity, ClipboardList } from 'lucide-react';
import { ViewMode } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

interface HeaderProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateTask: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  searchQuery,
  onSearchChange,
  onCreateTask
}) => {
  const viewOptions = [
    { id: 'vehicles', label: 'Fleet', icon: Car },
    { id: 'live-progress', label: 'Live Progress', icon: Activity },
    { id: 'schedule-summary', label: 'Schedule', icon: ClipboardList }
  ] as const;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200/50 shadow-soft">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo and Navigation */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">
              GPS Manager
            </h1>
          </div>
          
          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center bg-gray-100 rounded-xl p-1">
            {viewOptions.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id as ViewMode)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                  transition-all duration-200 ease-out
                  ${currentView === id
                    ? 'bg-white text-gray-900 shadow-soft'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Search and Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <Input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              icon={<Search className="w-4 h-4" />}
              className="w-64"
            />
          </div>

          <Button onClick={onCreateTask} size="sm">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Task</span>
          </Button>

          <div className="flex items-center gap-1">
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 ease-out">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 ease-out">
              <Settings className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 ease-out">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};