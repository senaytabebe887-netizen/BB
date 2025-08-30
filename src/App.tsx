import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LiveProgressTracking } from './components/LiveProgressTracking';
import { VehicleManagement } from './components/VehicleManagement';
import { ScheduleSummary } from './components/ScheduleSummary';
import { ViewMode } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('vehicles');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentView={currentView}
        onViewChange={setCurrentView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCreateTask={() => {}}
      />
      
      <div className="flex">
        {/* Show sidebar only for Fleet (vehicles) view */}
        {currentView === 'vehicles' && (
          <Sidebar 
            currentView={currentView}
            onViewChange={setCurrentView}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterPriority={filterPriority}
            onFilterPriorityChange={setFilterPriority}
            filterLocation={filterLocation}
            onFilterLocationChange={setFilterLocation}
          />
        )}
        
        <main className={`flex-1 mt-16 ${
          currentView === 'vehicles' ? 'ml-72 p-6' : 
          currentView === 'live-progress' ? 'ml-0' : 'ml-0 p-6'
        }`}>
          <div className={currentView === 'live-progress' ? 'w-full h-[calc(100vh-4rem)]' : 'w-full'}>
            {currentView === 'vehicles' && <VehicleManagement />}
            {currentView === 'live-progress' && <LiveProgressTracking />}
            {currentView === 'schedule-summary' && <ScheduleSummary />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;