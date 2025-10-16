import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import cron from 'node-cron';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// In-memory data storage (in production, use a database)
let dataSources = [
  {
    id: 'ds1',
    name: 'Customer Transactions',
    type: 'streaming',
    status: 'active',
    lastUpdated: new Date().toISOString(),
    recordsProcessed: 1245789,
  },
  {
    id: 'ds2',
    name: 'Product Inventory',
    type: 'batch',
    status: 'active',
    lastUpdated: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    recordsProcessed: 582341,
  },
  {
    id: 'ds3',
    name: 'Website Analytics',
    type: 'streaming',
    status: 'active',
    lastUpdated: new Date().toISOString(),
    recordsProcessed: 3541267,
  },
  {
    id: 'ds4',
    name: 'Marketing Campaign Data',
    type: 'batch',
    status: 'inactive',
    lastUpdated: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    recordsProcessed: 124578,
  },
  {
    id: 'ds5',
    name: 'IoT Sensor Data',
    type: 'streaming',
    status: 'error',
    lastUpdated: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    recordsProcessed: 8754123,
  },
];

let jobs = [
  {
    id: 'job1',
    name: 'Daily Customer Segmentation',
    status: 'running',
    startTime: new Date().toISOString(),
    progress: 65,
    type: 'spark',
  },
  {
    id: 'job2',
    name: 'Product Recommendation Model',
    status: 'completed',
    startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    progress: 100,
    type: 'python',
  },
  {
    id: 'job3',
    name: 'Fraud Detection Pipeline',
    status: 'running',
    startTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    progress: 78,
    type: 'spark',
  },
  {
    id: 'job4',
    name: 'Monthly Sales Report',
    status: 'scheduled',
    startTime: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    progress: 0,
    type: 'etl',
  },
  {
    id: 'job5',
    name: 'Customer Churn Analysis',
    status: 'failed',
    startTime: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
    progress: 45,
    type: 'python',
  },
];

let alerts = [
  {
    id: 'alert1',
    severity: 'critical',
    message: 'IoT Sensor Data stream connection lost',
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    resolved: false,
  },
  {
    id: 'alert2',
    severity: 'high',
    message: 'Customer Churn Analysis job failed',
    timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
    resolved: true,
  },
  {
    id: 'alert3',
    severity: 'medium',
    message: 'High memory usage on processing cluster',
    timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
    resolved: false,
  },
  {
    id: 'alert4',
    severity: 'low',
    message: 'Daily backup taking longer than usual',
    timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
    resolved: true,
  },
];

// Generate time series data
const generateTimeSeriesData = () => {
  const now = new Date();
  const data = [];
  
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      timestamp: timestamp.toISOString(),
      value: Math.floor(Math.random() * 1000) + 500,
    });
  }
  
  return data;
};

// API Routes

// Dashboard metrics
app.get('/api/dashboard/metrics', (req, res) => {
  const metrics = [
    {
      title: 'Total Processed Data',
      value: '1.2 TB',
      change: 12.5,
      icon: 'database',
    },
    {
      title: 'Active Jobs',
      value: jobs.filter(job => job.status === 'running').length,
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
  
  res.json(metrics);
});

// Time series data
app.get('/api/dashboard/timeseries', (req, res) => {
  const timeSeriesData = [
    {
      name: 'User Sessions',
      data: generateTimeSeriesData(),
    },
    {
      name: 'Transactions',
      data: generateTimeSeriesData().map(point => ({
        ...point,
        value: Math.floor(Math.random() * 500) + 200,
      })),
    },
    {
      name: 'API Calls',
      data: generateTimeSeriesData().map(point => ({
        ...point,
        value: Math.floor(Math.random() * 2000) + 1000,
      })),
    },
  ];
  
  res.json(timeSeriesData);
});

// Data sources
app.get('/api/datasources', (req, res) => {
  res.json(dataSources);
});

app.post('/api/datasources', (req, res) => {
  const newDataSource = {
    id: uuidv4(),
    ...req.body,
    lastUpdated: new Date().toISOString(),
    recordsProcessed: 0,
  };
  
  dataSources.push(newDataSource);
  res.status(201).json(newDataSource);
});

app.put('/api/datasources/:id', (req, res) => {
  const { id } = req.params;
  const index = dataSources.findIndex(ds => ds.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Data source not found' });
  }
  
  dataSources[index] = { ...dataSources[index], ...req.body };
  res.json(dataSources[index]);
});

app.delete('/api/datasources/:id', (req, res) => {
  const { id } = req.params;
  const index = dataSources.findIndex(ds => ds.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Data source not found' });
  }
  
  dataSources.splice(index, 1);
  res.status(204).send();
});

// Jobs
app.get('/api/jobs', (req, res) => {
  res.json(jobs);
});

app.post('/api/jobs', (req, res) => {
  const newJob = {
    id: uuidv4(),
    ...req.body,
    startTime: new Date().toISOString(),
    progress: 0,
  };
  
  jobs.push(newJob);
  res.status(201).json(newJob);
});

app.put('/api/jobs/:id', (req, res) => {
  const { id } = req.params;
  const index = jobs.findIndex(job => job.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Job not found' });
  }
  
  jobs[index] = { ...jobs[index], ...req.body };
  res.json(jobs[index]);
});

app.delete('/api/jobs/:id', (req, res) => {
  const { id } = req.params;
  const index = jobs.findIndex(job => job.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Job not found' });
  }
  
  jobs.splice(index, 1);
  res.status(204).send();
});

// Alerts
app.get('/api/alerts', (req, res) => {
  res.json(alerts);
});

app.post('/api/alerts', (req, res) => {
  const newAlert = {
    id: uuidv4(),
    ...req.body,
    timestamp: new Date().toISOString(),
  };
  
  alerts.push(newAlert);
  res.status(201).json(newAlert);
});

app.put('/api/alerts/:id', (req, res) => {
  const { id } = req.params;
  const index = alerts.findIndex(alert => alert.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  
  alerts[index] = { ...alerts[index], ...req.body };
  res.json(alerts[index]);
});

// Analytics data
app.get('/api/analytics/realtime', (req, res) => {
  const realtimeData = {
    activeUsers: Math.floor(Math.random() * 1000) + 500,
    requestsPerSecond: Math.floor(Math.random() * 100) + 50,
    dataThroughput: Math.floor(Math.random() * 1000) + 200,
    systemLoad: Math.floor(Math.random() * 100),
  };
  
  res.json(realtimeData);
});

app.get('/api/analytics/historical', (req, res) => {
  const historicalData = generateTimeSeriesData();
  res.json(historicalData);
});

// Settings
app.get('/api/settings', (req, res) => {
  const settings = {
    platformName: 'DataSpark Analytics',
    timeZone: 'UTC',
    dataRetention: '90 days',
    processingEngine: 'Apache Spark',
    maxConcurrentJobs: 10,
    autoScaling: true,
    features: {
      realtimeAlerts: true,
      dataCaching: true,
      mlPredictions: true,
      advancedSecurity: false,
      userAnalytics: true,
      geoAnalysis: false,
    },
  };
  
  res.json(settings);
});

app.put('/api/settings', (req, res) => {
  // In a real application, save to database
  res.json({ message: 'Settings updated successfully' });
});

// WebSocket for real-time updates
const server = createServer(app);
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  ws.on('message', (message) => {
    console.log('Received:', message.toString());
  });
  
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// Broadcast updates to all connected clients
const broadcast = (data) => {
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
};

// Simulate real-time data updates
setInterval(() => {
  // Update running jobs progress
  jobs.forEach(job => {
    if (job.status === 'running' && job.progress < 100) {
      job.progress = Math.min(job.progress + Math.random() * 5, 100);
      if (job.progress >= 100) {
        job.status = 'completed';
        job.endTime = new Date().toISOString();
      }
    }
  });
  
  // Update data source records
  dataSources.forEach(ds => {
    if (ds.status === 'active') {
      ds.recordsProcessed += Math.floor(Math.random() * 100);
      ds.lastUpdated = new Date().toISOString();
    }
  });
  
  // Broadcast updates
  broadcast({
    type: 'update',
    data: {
      jobs,
      dataSources,
    },
  });
}, 5000);

// Cron job for scheduled tasks
cron.schedule('0 0 * * *', () => {
  console.log('Running daily maintenance tasks...');
  // Add scheduled job logic here
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Big Data Analytics Backend running on port ${PORT}`);
  console.log(`📊 WebSocket server ready for real-time updates`);
  console.log(`🔗 API endpoints available at http://localhost:${PORT}/api`);
});

export default app;

