import React, { useState, useEffect } from 'react';
import TimeSeriesChart from '../components/TimeSeriesChart';
import { Filter, Download, Calendar, RefreshCw } from 'lucide-react';
import apiService from '../services/api';
import { TimeSeriesData } from '../types';

const Analytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('realtime');
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  const [realtimeData, setRealtimeData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState('24h');
  
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true);
        const [timeSeries, realtime] = await Promise.all([
          apiService.getTimeSeriesData(),
          apiService.getRealtimeData(),
        ]);
        
        setTimeSeriesData(timeSeries);
        setRealtimeData(realtime);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch analytics data:', err);
        setError('Failed to load analytics data. Please check if the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, []);

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const [timeSeries, realtime] = await Promise.all([
        apiService.getTimeSeriesData(),
        apiService.getRealtimeData(),
      ]);
      
      setTimeSeriesData(timeSeries);
      setRealtimeData(realtime);
      setError(null);
    } catch (err) {
      console.error('Failed to refresh analytics data:', err);
      setError('Failed to refresh analytics data');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const csvContent = [
      ['Timestamp', 'User Sessions', 'Transactions', 'API Calls'],
      ...timeSeriesData[0]?.data.map((point, index) => [
        point.timestamp,
        point.value.toString(),
        timeSeriesData[1]?.data[index]?.value.toString() || '0',
        timeSeriesData[2]?.data[index]?.value.toString() || '0'
      ]) || []
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-${timeRange}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleVisualizationClick = (vizType: string) => {
    console.log(`Opening ${vizType} visualization`);
    // In a real implementation, this would open the specific visualization
    alert(`${vizType} visualization would open here`);
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading analytics data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-500">Visualize and analyze your data</p>
        </div>
        <div className="flex items-center space-x-2">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button 
            onClick={handleRefresh}
            className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
          <button 
            onClick={handleExport}
            className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            <Download size={16} />
            <span>Export</span>
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex border-b border-gray-200">
          <button
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === 'realtime'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('realtime')}
          >
            Real-time
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === 'historical'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('historical')}
          >
            Historical
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === 'predictive'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('predictive')}
          >
            Predictive
          </button>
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

      {activeTab === 'realtime' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md p-5">
            <h3 className="text-lg font-semibold text-gray-900">Active Users</h3>
            <p className="text-3xl font-bold text-blue-600">
              {realtimeData ? realtimeData.activeUsers : 'Loading...'}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-5">
            <h3 className="text-lg font-semibold text-gray-900">Requests/sec</h3>
            <p className="text-3xl font-bold text-green-600">
              {realtimeData ? realtimeData.requestsPerSecond : 'Loading...'}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-5">
            <h3 className="text-lg font-semibold text-gray-900">Data Throughput</h3>
            <p className="text-3xl font-bold text-purple-600">
              {realtimeData ? `${realtimeData.dataThroughput} MB/s` : 'Loading...'}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-5">
            <h3 className="text-lg font-semibold text-gray-900">System Load</h3>
            <p className="text-3xl font-bold text-orange-600">
              {realtimeData ? `${realtimeData.systemLoad}%` : 'Loading...'}
            </p>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 gap-6">
        {timeSeriesData.length > 0 ? (
          <TimeSeriesChart 
            data={timeSeriesData} 
            title="Combined Metrics (Last 24 Hours)" 
          />
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500">Loading chart data...</p>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-5">
          <h2 className="text-lg font-semibold mb-4">Top User Segments</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">New Users</span>
                <span className="text-sm font-medium">32%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '32%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">Returning Users</span>
                <span className="text-sm font-medium">45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">Power Users</span>
                <span className="text-sm font-medium">18%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '18%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">Inactive Users</span>
                <span className="text-sm font-medium">5%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gray-500 h-2 rounded-full" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-5">
          <h2 className="text-lg font-semibold mb-4">Geographic Distribution</h2>
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500">Interactive map would be displayed here</p>
            {/* In a real implementation, this would be a map visualization */}
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-5">
        <h2 className="text-lg font-semibold mb-4">Available Visualizations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            onClick={() => handleVisualizationClick('Time Series Analysis')}
            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors"
          >
            <h3 className="font-medium">Time Series Analysis</h3>
            <p className="text-sm text-gray-500 mt-1">Analyze trends over time</p>
          </div>
          <div 
            onClick={() => handleVisualizationClick('Cohort Analysis')}
            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors"
          >
            <h3 className="font-medium">Cohort Analysis</h3>
            <p className="text-sm text-gray-500 mt-1">Compare groups of users</p>
          </div>
          <div 
            onClick={() => handleVisualizationClick('Funnel Analysis')}
            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors"
          >
            <h3 className="font-medium">Funnel Analysis</h3>
            <p className="text-sm text-gray-500 mt-1">Track conversion paths</p>
          </div>
          <div 
            onClick={() => handleVisualizationClick('Heatmaps')}
            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors"
          >
            <h3 className="font-medium">Heatmaps</h3>
            <p className="text-sm text-gray-500 mt-1">Visualize data density</p>
          </div>
          <div 
            onClick={() => handleVisualizationClick('Correlation Analysis')}
            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors"
          >
            <h3 className="font-medium">Correlation Analysis</h3>
            <p className="text-sm text-gray-500 mt-1">Identify relationships</p>
          </div>
          <div 
            onClick={() => handleVisualizationClick('Custom Dashboard')}
            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors"
          >
            <h3 className="font-medium">Custom Dashboard</h3>
            <p className="text-sm text-gray-500 mt-1">Create your own visualizations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;