import React, { useState, useEffect } from 'react';
import MetricCard from '../components/MetricCard';
import TimeSeriesChart from '../components/TimeSeriesChart';
import DataSourceTable from '../components/DataSourceTable';
import JobsList from '../components/JobsList';
import AlertsList from '../components/AlertsList';
import { useWebSocket } from '../hooks/useWebSocket';
import apiService from '../services/api';
import { MetricCard as MetricCardType, TimeSeriesData, DataSource, Job, Alert } from '../types';

const Dashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<MetricCardType[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  const [dataSources, setDataSources] = useState<DataSource[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { lastMessage } = useWebSocket('ws://localhost:5001');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [metricsData, timeSeriesData, dataSourcesData, jobsData, alertsData] = await Promise.all([
          apiService.getMetrics(),
          apiService.getTimeSeriesData(),
          apiService.getDataSources(),
          apiService.getJobs(),
          apiService.getAlerts(),
        ]);

        setMetrics(metricsData);
        setTimeSeriesData(timeSeriesData);
        setDataSources(dataSourcesData);
        setJobs(jobsData);
        setAlerts(alertsData);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Failed to load dashboard data. Please check if the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Handle real-time updates from WebSocket
  useEffect(() => {
    if (lastMessage && lastMessage.type === 'update') {
      if (lastMessage.data.jobs) {
        setJobs(lastMessage.data.jobs);
      }
      if (lastMessage.data.dataSources) {
        setDataSources(lastMessage.data.dataSources);
      }
    }
  }, [lastMessage]);

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Connection Error</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
                <p className="mt-2">Make sure the backend server is running on port 5001.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Overview of your big data analytics platform</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} metric={metric} />
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TimeSeriesChart 
          data={[timeSeriesData[0]]} 
          title="User Sessions (Last 24 Hours)" 
        />
        <TimeSeriesChart 
          data={[timeSeriesData[1], timeSeriesData[2]]} 
          title="Transactions & API Calls (Last 24 Hours)" 
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <DataSourceTable dataSources={dataSources.slice(0, 3)} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <JobsList jobs={jobs.slice(0, 3)} />
        <AlertsList alerts={alerts} />
      </div>
    </div>
  );
};

export default Dashboard;