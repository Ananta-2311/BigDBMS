import React from 'react';
import { Alert } from '../types';
import { AlertTriangle, AlertCircle, Bell, CheckCircle } from 'lucide-react';

interface AlertsListProps {
  alerts: Alert[];
}

const AlertsList: React.FC<AlertsListProps> = ({ alerts }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle className="text-red-500" size={18} />;
      case 'high':
        return <AlertTriangle className="text-orange-500" size={18} />;
      case 'medium':
        return <Bell className="text-yellow-500" size={18} />;
      case 'low':
        return <Bell className="text-blue-500" size={18} />;
      default:
        return null;
    }
  };

  const getSeverityClass = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold">System Alerts</h2>
        <p className="text-sm text-gray-500">Monitor system health and issues</p>
      </div>
      <div className="overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {alerts.map((alert) => (
            <li key={alert.id} className={`p-5 hover:bg-gray-50 ${alert.resolved ? 'bg-gray-50' : ''}`}>
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                  {getSeverityIcon(alert.severity)}
                </div>
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                      <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium capitalize ${getSeverityClass(alert.severity)}`}>
                        {alert.severity}
                      </span>
                    </div>
                    {alert.resolved && (
                      <span className="flex items-center text-green-500 text-xs font-medium">
                        <CheckCircle size={14} className="mr-1" />
                        Resolved
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    {formatDate(alert.timestamp)}
                  </p>
                </div>
                <div className="ml-4">
                  <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                    {alert.resolved ? 'View Details' : 'Resolve'}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AlertsList;