import React from 'react';
import { CheckCircle2, Clock, AlertCircle, Circle } from 'lucide-react';

interface StatusIndicatorProps {
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'md',
  showLabel = true
}) => {
  const config = {
    pending: {
      icon: Circle,
      color: 'text-gray-400',
      bgColor: 'bg-gray-100',
      label: 'Pending'
    },
    'in-progress': {
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      label: 'In Progress'
    },
    completed: {
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
      label: 'Completed'
    },
    overdue: {
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      label: 'Overdue'
    }
  };

  const { icon: Icon, color, bgColor, label } = config[status];

  const sizes = {
    sm: { icon: 'w-3 h-3', container: 'p-1' },
    md: { icon: 'w-4 h-4', container: 'p-2' },
    lg: { icon: 'w-5 h-5', container: 'p-2.5' }
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`${bgColor} ${sizes[size].container} rounded-full`}>
        <Icon className={`${color} ${sizes[size].icon}`} />
      </div>
      {showLabel && (
        <span className={`text-sm font-medium ${color}`}>
          {label}
        </span>
      )}
    </div>
  );
};