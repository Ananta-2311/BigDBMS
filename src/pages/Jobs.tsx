import React, { useState, useEffect } from 'react';
import JobsList from '../components/JobsList';
import { Plus, Filter, RefreshCw, Clock, X } from 'lucide-react';
import apiService from '../services/api';
import { Job } from '../types';

const Jobs: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const data = await apiService.getJobs();
        setJobs(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch jobs:', err);
        setError('Failed to load jobs. Please check if the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleCreateJob = async (data: Partial<Job>) => {
    try {
      const newJob = await apiService.createJob(data);
      setJobs([...jobs, newJob]);
      setShowCreateModal(false);
    } catch (err) {
      console.error('Failed to create job:', err);
      setError('Failed to create job');
    }
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const data = await apiService.getJobs();
      setJobs(data);
      setError(null);
    } catch (err) {
      console.error('Failed to refresh jobs:', err);
      setError('Failed to refresh jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleUseTemplate = async (templateName: string) => {
    const templateData = {
      name: templateName,
      type: 'spark' as 'spark' | 'python' | 'etl',
      status: 'scheduled' as 'running' | 'completed' | 'failed' | 'scheduled',
    };
    
    await handleCreateJob(templateData);
  };

  const filteredJobs = jobs.filter(job => {
    const typeMatch = filterType === 'all' || job.type === filterType;
    const statusMatch = filterStatus === 'all' || job.status === filterStatus;
    return typeMatch && statusMatch;
  });

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Processing Jobs</h1>
          <p className="text-gray-500">Manage and monitor your data processing tasks</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <Plus size={18} className="mr-1" />
          Create New Job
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
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="spark">Spark</option>
              <option value="python">Python</option>
              <option value="etl">ETL</option>
            </select>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="running">Running</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
              <option value="scheduled">Scheduled</option>
            </select>
          </div>
          <button 
            onClick={handleRefresh}
            className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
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
      
      <JobsList jobs={filteredJobs} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-5">
          <h2 className="text-lg font-semibold mb-4">Job Templates</h2>
          <ul className="divide-y divide-gray-200">
            <li className="py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">Daily Data Aggregation</p>
                <p className="text-sm text-gray-500">Aggregates daily metrics from all sources</p>
              </div>
              <button 
                onClick={() => handleUseTemplate('Daily Data Aggregation')}
                className="text-blue-600 hover:text-blue-900 text-sm font-medium"
              >
                Use Template
              </button>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">Customer Segmentation</p>
                <p className="text-sm text-gray-500">ML-based customer segmentation</p>
              </div>
              <button 
                onClick={() => handleUseTemplate('Customer Segmentation')}
                className="text-blue-600 hover:text-blue-900 text-sm font-medium"
              >
                Use Template
              </button>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">Data Quality Check</p>
                <p className="text-sm text-gray-500">Validates data quality and integrity</p>
              </div>
              <button 
                onClick={() => handleUseTemplate('Data Quality Check')}
                className="text-blue-600 hover:text-blue-900 text-sm font-medium"
              >
                Use Template
              </button>
            </li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-5">
          <h2 className="text-lg font-semibold mb-4">Scheduled Jobs</h2>
          <ul className="divide-y divide-gray-200">
            <li className="py-3 flex justify-between items-center">
              <div className="flex items-start">
                <Clock className="text-blue-500 mt-0.5 mr-2" size={16} />
                <div>
                  <p className="font-medium">Monthly Sales Report</p>
                  <p className="text-sm text-gray-500">Next run: 06/02/2023 00:00</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">Edit</button>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div className="flex items-start">
                <Clock className="text-blue-500 mt-0.5 mr-2" size={16} />
                <div>
                  <p className="font-medium">Weekly User Analytics</p>
                  <p className="text-sm text-gray-500">Next run: 06/05/2023 01:00</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">Edit</button>
            </li>
            <li className="py-3 flex justify-between items-center">
              <div className="flex items-start">
                <Clock className="text-blue-500 mt-0.5 mr-2" size={16} />
                <div>
                  <p className="font-medium">Daily Backup</p>
                  <p className="text-sm text-gray-500">Next run: 06/02/2023 03:00</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">Edit</button>
            </li>
          </ul>
        </div>
      </div>

      {/* Create Job Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Create New Job</h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <CreateJobForm onSubmit={handleCreateJob} onCancel={() => setShowCreateModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

// Create Job Form Component
const CreateJobForm: React.FC<{ onSubmit: (data: Partial<Job>) => void; onCancel: () => void }> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'spark' as 'spark' | 'python' | 'etl',
    status: 'scheduled' as 'running' | 'completed' | 'failed' | 'scheduled',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Job Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value as 'spark' | 'python' | 'etl' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="spark">Apache Spark</option>
          <option value="python">Python</option>
          <option value="etl">ETL</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as 'running' | 'completed' | 'failed' | 'scheduled' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="scheduled">Scheduled</option>
          <option value="running">Running</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>
      <div className="flex justify-end space-x-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Create Job
        </button>
      </div>
    </form>
  );
};

export default Jobs;