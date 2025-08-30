import React, { useState } from 'react';
import { Car, MapPin, Fuel, Eclipse as Gps, Search } from 'lucide-react';
import { Vehicle } from '../types';
import { vehicles, calculateLocationStats } from '../data/vehicles';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Input } from './ui/Input';
import { StatusIndicator } from './ui/StatusIndicator';

interface VehicleManagementProps {
  onVehicleSelect?: (vehicle: Vehicle) => void;
}

export const VehicleManagement: React.FC<VehicleManagementProps> = ({ onVehicleSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.vehicleType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vehicle.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = locationFilter === 'all' || vehicle.location === locationFilter;
    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
    
    return matchesSearch && matchesLocation && matchesStatus;
  });

  const locations = ['all', ...Array.from(new Set(vehicles.map(v => v.location)))];
  const statuses = ['all', 'pending', 'in-progress', 'completed'];

  const locationStats = calculateLocationStats(vehicles);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Fleet Management</h1>
        <p className="text-gray-600">Monitor GPS installation progress across all vehicles</p>
      </div>

      {/* Location Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-stagger">
        {Object.entries(locationStats).map(([location, stats]) => (
          <Card key={location} hover padding="lg" className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-medium">
                {location.charAt(0)}
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{location}</h3>
            <div className="text-3xl font-bold text-indigo-600 mb-4">{stats.total}</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Completed</span>
                <Badge variant="success" size="sm">{stats.completed}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Active</span>
                <Badge variant="info" size="sm">{stats.inProgress}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pending</span>
                <Badge variant="default" size="sm">{stats.pending}</Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card padding="lg">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search vehicles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>
          <div className="flex gap-3">
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white text-sm font-medium transition-all duration-200 ease-out"
            >
              {locations.map(location => (
                <option key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white text-sm font-medium transition-all duration-200 ease-out"
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-stagger">
        {filteredVehicles.map((vehicle) => (
          <Card
            key={vehicle.id}
            hover
            padding="lg"
            onClick={() => onVehicleSelect?.(vehicle)}
            className="group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-100 rounded-xl group-hover:bg-indigo-200 transition-colors duration-200">
                  <Car className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{vehicle.id}</h3>
                  <p className="text-sm text-gray-600">{vehicle.vehicleType}</p>
                </div>
              </div>
              <StatusIndicator status={vehicle.status} showLabel={false} size="sm" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">{vehicle.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gps className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">GPS Device</span>
                </div>
                <Badge variant={vehicle.gpsRequired ? 'info' : 'default'} size="sm">
                  {vehicle.gpsRequired ? 'Required' : 'Not Required'}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Fuel className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">Fuel Sensors</span>
                </div>
                <Badge variant="info" size="sm">
                  {vehicle.fuelSensorsRequired}
                </Badge>
              </div>

              {vehicle.fuelTanks > 1 && (
                <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200/50">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-xs font-medium text-amber-800">
                      Multi-tank vehicle ({vehicle.fuelTanks} tanks)
                    </span>
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredVehicles.length === 0 && (
        <div className="text-center py-16 animate-fade-in">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Car className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No vehicles found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};