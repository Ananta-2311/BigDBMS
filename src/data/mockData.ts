import { TimeSeriesData, MetricCard, DataSource, Job, Alert } from '../types';

// Mock time series data
export const timeSeriesData: TimeSeriesData[] = [
  {
    name: 'User Sessions',
    data: Array.from({ length: 24 }, (_, i) => ({
      timestamp: `2023-06-01T${String(i).padStart(2, '0')}:00:00Z`,
      value: Math.floor(Math.random() * 1000) + 500,
    })),
  },
  {
    name: 'Transactions',
    data: Array.from({ length: 24 }, (_, i) => ({
      timestamp: `2023-06-01T${String(i).padStart(2, '0')}:00:00Z`,
      value: Math.floor(Math.random() * 500) + 200,
    })),
  },
  {
    name: 'API Calls',
    data: Array.from({ length: 24 }, (_, i) => ({
      timestamp: `2023-06-01T${String(i).padStart(2, '0')}:00:00Z`,
      value: Math.floor(Math.random() * 2000) + 1000,
    })),
  },
];

// Mock metric cards
export const metricCards: MetricCard[] = [
  {
    title: 'Total Processed Data',
    value: '1.2 TB',
    change: 12.5,
    icon: 'database',
  },
  {
    title: 'Active Jobs',
    value: 8,
    change: -3.2,
    icon: 'cpu',
  },
  {
    title: 'Avg. Processing Time',
    value: '1.8s',
    change: -15.4,
    icon: 'timer',
  },
  {
    title: 'System Health',
    value: '98%',
    change: 2.1,
    icon: 'activity',
  },
];

// Mock data sources
export const dataSources: DataSource[] = [
  {
    id: 'ds1',
    name: 'Customer Transactions',
    type: 'streaming',
    status: 'active',
    lastUpdated: '2023-06-01T12:30:45Z',
    recordsProcessed: 1245789,
  },
  {
    id: 'ds2',
    name: 'Product Inventory',
    type: 'batch',
    status: 'active',
    lastUpdated: '2023-06-01T08:15:22Z',
    recordsProcessed: 582341,
  },
  {
    id: 'ds3',
    name: 'Website Analytics',
    type: 'streaming',
    status: 'active',
    lastUpdated: '2023-06-01T12:45:12Z',
    recordsProcessed: 3541267,
  },
  {
    id: 'ds4',
    name: 'Marketing Campaign Data',
    type: 'batch',
    status: 'inactive',
    lastUpdated: '2023-05-31T22:10:05Z',
    recordsProcessed: 124578,
  },
  {
    id: 'ds5',
    name: 'IoT Sensor Data',
    type: 'streaming',
    status: 'error',
    lastUpdated: '2023-06-01T11:05:33Z',
    recordsProcessed: 8754123,
  },
];

// Mock jobs
export const jobs: Job[] = [
  {
    id: 'job1',
    name: 'Daily Customer Segmentation',
    status: 'running',
    startTime: '2023-06-01T12:00:00Z',
    progress: 65,
    type: 'spark',
  },
  {
    id: 'job2',
    name: 'Product Recommendation Model',
    status: 'completed',
    startTime: '2023-06-01T10:30:00Z',
    endTime: '2023-06-01T11:45:22Z',
    progress: 100,
    type: 'python',
  },
  {
    id: 'job3',
    name: 'Fraud Detection Pipeline',
    status: 'running',
    startTime: '2023-06-01T11:15:00Z',
    progress: 78,
    type: 'spark',
  },
  {
    id: 'job4',
    name: 'Monthly Sales Report',
    status: 'scheduled',
    startTime: '2023-06-02T00:00:00Z',
    progress: 0,
    type: 'etl',
  },
  {
    id: 'job5',
    name: 'Customer Churn Analysis',
    status: 'failed',
    startTime: '2023-06-01T09:00:00Z',
    endTime: '2023-06-01T09:12:45Z',
    progress: 45,
    type: 'python',
  },
];

// Mock alerts
export const alerts: Alert[] = [
  {
    id: 'alert1',
    severity: 'critical',
    message: 'IoT Sensor Data stream connection lost',
    timestamp: '2023-06-01T11:05:33Z',
    resolved: false,
  },
  {
    id: 'alert2',
    severity: 'high',
    message: 'Customer Churn Analysis job failed',
    timestamp: '2023-06-01T09:12:45Z',
    resolved: true,
  },
  {
    id: 'alert3',
    severity: 'medium',
    message: 'High memory usage on processing cluster',
    timestamp: '2023-06-01T10:45:12Z',
    resolved: false,
  },
  {
    id: 'alert4',
    severity: 'low',
    message: 'Daily backup taking longer than usual',
    timestamp: '2023-06-01T07:30:22Z',
    resolved: true,
  },
];