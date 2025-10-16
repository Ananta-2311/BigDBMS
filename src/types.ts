export interface DataPoint {
  timestamp: string;
  value: number;
}

export interface TimeSeriesData {
  name: string;
  data: DataPoint[];
}

export interface MetricCard {
  title: string;
  value: string | number;
  change: number;
  icon: string;
}

export interface DataSource {
  id: string;
  name: string;
  type: 'streaming' | 'batch';
  status: 'active' | 'inactive' | 'error';
  lastUpdated: string;
  recordsProcessed: number;
}

export interface Job {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'failed' | 'scheduled';
  startTime: string;
  endTime?: string;
  progress: number;
  type: 'spark' | 'python' | 'etl';
}

export interface Alert {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: string;
  resolved: boolean;
}