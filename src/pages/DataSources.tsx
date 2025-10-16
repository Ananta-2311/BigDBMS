import React, { useState, useEffect } from 'react';
import DataSourceTable from '../components/DataSourceTable';
import { Plus, Filter, Download, X } from 'lucide-react';
import apiService from '../services/api';
import { DataSource } from '../types';

const DataSources: React.FC = () => {
  const [dataSources, setDataSources] = useState<DataSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const fetchDataSources = async () => {
      try {
        setLoading(true);
        const data = await apiService.getDataSources();
        setDataSources(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch data sources:', err);
        setError('Failed to load data sources. Please check if the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchDataSources();
  }, []);

  const handleAddDataSource = async (data: Partial<DataSource>) => {
    try {
      const newDataSource = await apiService.createDataSource(data);
      setDataSources([...dataSources, newDataSource]);
      setShowAddModal(false);
    } catch (err) {
      console.error('Failed to create data source:', err);
      setError('Failed to create data source');
    }
  };

  const handleExport = () => {
    const csvContent = [
      ['Name', 'Type', 'Status', 'Last Updated', 'Records Processed'],
      ...dataSources.map(ds => [
        ds.name,
        ds.type,
        ds.status,
        new Date(ds.lastUpdated).toLocaleString(),
        ds.recordsProcessed.toString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data-sources.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const filteredDataSources = dataSources.filter(ds => {
    const typeMatch = filterType === 'all' || ds.type === filterType;
    const statusMatch = filterStatus === 'all' || ds.status === filterStatus;
    return typeMatch && statusMatch;
  });

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading data sources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Data Sources</h1>
          <p className="text-gray-500">Manage your data connections and integrations</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <Plus size={18} className="mr-1" />
          Add Data Source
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
              <option value="streaming">Streaming</option>
              <option value="batch">Batch</option>
            </select>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="error">Error</option>
            </select>
          </div>
          <button 
            onClick={handleExport}
            className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            <Download size={16} />
            <span>Export</span>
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
      
      <DataSourceTable dataSources={filteredDataSources} />
      
      <div className="bg-white rounded-lg shadow-md p-5">
        <h2 className="text-lg font-semibold mb-4">Available Connectors</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors">
            <h3 className="font-medium">Apache Kafka</h3>
            <p className="text-sm text-gray-500 mt-1">Stream processing platform</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors">
            <h3 className="font-medium">Amazon S3</h3>
            <p className="text-sm text-gray-500 mt-1">Cloud object storage</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors">
            <h3 className="font-medium">PostgreSQL</h3>
            <p className="text-sm text-gray-500 mt-1">Relational database</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors">
            <h3 className="font-medium">MongoDB</h3>
            <p className="text-sm text-gray-500 mt-1">NoSQL database</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors">
            <h3 className="font-medium">REST API</h3>
            <p className="text-sm text-gray-500 mt-1">HTTP-based data source</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors">
            <h3 className="font-medium">HDFS</h3>
            <p className="text-sm text-gray-500 mt-1">Hadoop distributed file system</p>
          </div>
        </div>
      </div>

      {/* Add Data Source Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add New Data Source</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <AddDataSourceForm onSubmit={handleAddDataSource} onCancel={() => setShowAddModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

// Add Data Source Form Component
const AddDataSourceForm: React.FC<{ onSubmit: (data: Partial<DataSource>) => void; onCancel: () => void }> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'streaming' as 'streaming' | 'batch',
    status: 'active' as 'active' | 'inactive' | 'error',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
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
          onChange={(e) => setFormData({ ...formData, type: e.target.value as 'streaming' | 'batch' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="streaming">Streaming</option>
          <option value="batch">Batch</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' | 'error' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="error">Error</option>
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
          Add Data Source
        </button>
      </div>
    </form>
  );
};

export default DataSources;