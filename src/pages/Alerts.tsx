import React, { useState, useEffect } from 'react';
import AlertsList from '../components/AlertsList';
import { Filter, Bell, Settings } from 'lucide-react';
import apiService from '../services/api';
import { Alert } from '../types';

const Alerts: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showResolved, setShowResolved] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setLoading(true);
        const data = await apiService.getAlerts();
        setAlerts(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch alerts:', err);
        setError('Failed to load alerts. Please check if the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  const handleAlertSettings = () => {
    alert('Alert settings would open here');
  };

  const handleEditRule = (ruleName: string) => {
    alert(`Edit ${ruleName} rule`);
  };

  const handleEditChannel = (channelName: string) => {
    alert(`Edit ${channelName} channel`);
  };

  const filteredAlerts = alerts.filter(alert => {
    const severityMatch = filterSeverity === 'all' || alert.severity === filterSeverity;
    const statusMatch = filterStatus === 'all' || (filterStatus === 'resolved' ? alert.resolved : !alert.resolved);
    const resolvedMatch = showResolved || !alert.resolved;
    return severityMatch && statusMatch && resolvedMatch;
  });

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading alerts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Alerts</h1>
          <p className="text-gray-500">Monitor system health and issues</p>
        </div>
        <button 
          onClick={handleAlertSettings}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center"
        >
          <Settings size={18} className="mr-1" />
          Alert Settings
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Filter size={16} />
              <span>Filter</span>
            </button>
            <select 
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="resolved">Resolved</option>
              <option value="unresolved">Unresolved</option>
            </select>
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-500 mr-2">Show resolved</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={showResolved}
                onChange={(e) => setShowResolved(e.target.checked)}
              />
              <span className="slider round"></span>
            </label>
          </div>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <AlertsList alerts={filteredAlerts} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-5">
          <h2 className="text-lg font-semibold mb-4">Alert Rules</h2>
          <ul className="divide-y divide-gray-200">
            <li className="py-3 flex justify-between items-center">
              <div className="flex items-start">
                <Bell className="text-red-500 mt-0.5 mr-2" size={16} />
                <div>
                  <p className="font-medium">High Memory Usage</p>
                  <p className="text-sm text-gray-500">Triggers when memory usage exceeds 90%</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium mr-2">Active</span>
                <button 
                  onClick={() => handleEditRule('High Memory Usage')}
                  className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                  Edit
                </button>
              </div>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div className="flex items-start">
                <Bell className="text-orange-500 mt-0.5 mr-2" size={16} />
                <div>
                  <p className="font-medium">Job Failure</p>
                  <p className="text-sm text-gray-500">Triggers when any job fails</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium mr-2">Active</span>
                <button 
                  onClick={() => handleEditRule('Job Failure')}
                  className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                  Edit
                </button>
              </div>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div className="flex items-start">
                <Bell className="text-yellow-500 mt-0.5 mr-2" size={16} />
                <div>
                  <p className="font-medium">Data Source Connection Lost</p>
                  <p className="text-sm text-gray-500">Triggers when connection to a data source is lost</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium mr-2">Active</span>
                <button 
                  onClick={() => handleEditRule('Data Source Connection Lost')}
                  className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                  Edit
                </button>
              </div>
            </li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-5">
          <h2 className="text-lg font-semibold mb-4">Notification Channels</h2>
          <ul className="divide-y divide-gray-200">
            <li className="py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-gray-500">Sends alerts to admin@example.com</p>
              </div>
              <div className="flex items-center">
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium mr-2">Active</span>
                <button 
                  onClick={() => handleEditChannel('Email Notifications')}
                  className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                  Edit
                </button>
              </div>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">Slack Channel</p>
                <p className="text-sm text-gray-500">Posts alerts to #system-alerts channel</p>
              </div>
              <div className="flex items-center">
                <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium mr-2">Active</span>
                <button 
                  onClick={() => handleEditChannel('Slack Channel')}
                  className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                  Edit
                </button>
              </div>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">SMS Notifications</p>
                <p className="text-sm text-gray-500">Sends critical alerts via SMS</p>
              </div>
              <div className="flex items-center">
                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-800 text-xs font-medium mr-2">Inactive</span>
                <button 
                  onClick={() => handleEditChannel('SMS Notifications')}
                  className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                >
                  Edit
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Alerts;