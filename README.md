# Big Data Analytics Platform

A comprehensive big data analytics platform built with React, Node.js, and Express. This platform provides real-time data processing, analytics visualization, and system monitoring capabilities.

## Features

- **Real-time Dashboard**: Live metrics and system health monitoring
- **Data Sources Management**: Connect and manage various data sources (Kafka, S3, PostgreSQL, MongoDB, etc.)
- **Job Processing**: Create and monitor Apache Spark, Python, and ETL jobs
- **Analytics Visualization**: Interactive charts and real-time data analysis
- **Alert System**: Comprehensive alerting with multiple notification channels
- **Settings Management**: Configurable platform settings and feature toggles

## Technology Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons
- React Router for navigation

### Backend
- Node.js with Express
- WebSocket for real-time updates
- CORS enabled for cross-origin requests
- In-memory data storage (production would use a database)

## Project Structure

```
BigDBMS/
├── backend/                 # Backend API server
│   ├── package.json
│   ├── server.js           # Main server file
│   └── config.js           # Configuration
├── src/                    # Frontend React application
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── services/          # API service layer
│   ├── hooks/             # Custom React hooks
│   ├── types.ts           # TypeScript type definitions
│   └── data/              # Mock data (legacy)
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   The backend will run on `http://localhost:5001`

2. **Start the Frontend Development Server**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Open the Application**
   Navigate to `http://localhost:5173` in your browser

## API Endpoints

### Dashboard
- `GET /api/dashboard/metrics` - Get dashboard metrics
- `GET /api/dashboard/timeseries` - Get time series data

### Data Sources
- `GET /api/datasources` - Get all data sources
- `POST /api/datasources` - Create new data source
- `PUT /api/datasources/:id` - Update data source
- `DELETE /api/datasources/:id` - Delete data source

### Jobs
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs` - Create new job
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### Alerts
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts` - Create new alert
- `PUT /api/alerts/:id` - Update alert

### Analytics
- `GET /api/analytics/realtime` - Get real-time analytics data
- `GET /api/analytics/historical` - Get historical data

### Settings
- `GET /api/settings` - Get platform settings
- `PUT /api/settings` - Update settings

## Features Overview

### Dashboard
- Real-time metrics display
- Interactive time series charts
- System health indicators
- Live data updates via WebSocket

### Data Sources
- Add, edit, and delete data sources
- Filter by type and status
- Export data to CSV
- Support for multiple connector types

### Jobs
- Create and manage processing jobs
- Real-time job monitoring
- Job templates for common tasks
- Scheduled job management

### Analytics
- Real-time analytics dashboard
- Historical data analysis
- Interactive visualizations
- Export capabilities

### Alerts
- System health monitoring
- Configurable alert rules
- Multiple notification channels
- Alert filtering and management

### Settings
- Platform configuration
- Feature toggles
- User management (placeholder)
- Security settings (placeholder)

## Real-time Features

The platform includes WebSocket support for real-time updates:
- Live job progress updates
- Real-time data source status changes
- Dynamic metric updates
- Automatic reconnection handling

## Development

### Adding New Features

1. **Backend**: Add new API endpoints in `backend/server.js`
2. **Frontend**: Create new components in `src/components/` or pages in `src/pages/`
3. **API Integration**: Use the `apiService` in `src/services/api.ts`

### Code Organization

- **Components**: Reusable UI components
- **Pages**: Full page components with routing
- **Services**: API communication layer
- **Hooks**: Custom React hooks for shared logic
- **Types**: TypeScript type definitions

## Production Considerations

For production deployment, consider:

1. **Database Integration**: Replace in-memory storage with a proper database (PostgreSQL, MongoDB)
2. **Authentication**: Add user authentication and authorization
3. **Security**: Implement proper security measures
4. **Monitoring**: Add application monitoring and logging
5. **Scaling**: Implement horizontal scaling for the backend
6. **Caching**: Add Redis for caching frequently accessed data

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
