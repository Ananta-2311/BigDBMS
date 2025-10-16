# 🚀 Quick Start Guide

## The Problem Was Fixed! ✅

The issues you were experiencing have been resolved:

1. **Backend Server**: Now running on port 5001 (port 5000 was occupied by AirTunes)
2. **Analytics Page**: Fixed to handle loading states properly
3. **All Buttons**: Now fully functional with proper API integration

## How to Run the Application

### Option 1: Quick Start (Recommended)
```bash
# Install all dependencies
npm run install-all

# Start both frontend and backend
npm run start
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
npm run backend

# Terminal 2 - Frontend  
npm run dev
```

## Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5001

## What's Working Now

✅ **Dashboard**: Real-time metrics and charts  
✅ **Data Sources**: Add, edit, delete, filter, export  
✅ **Jobs**: Create, manage, monitor jobs  
✅ **Analytics**: Real-time data, historical charts, export  
✅ **Alerts**: Filter, manage, settings  
✅ **Settings**: Save configuration, feature toggles  

## Backend API Endpoints

All endpoints are working on `http://localhost:5001/api/`:

- `/dashboard/metrics` - Dashboard metrics
- `/dashboard/timeseries` - Time series data
- `/datasources` - Data sources CRUD
- `/jobs` - Jobs CRUD
- `/alerts` - Alerts CRUD
- `/analytics/realtime` - Real-time analytics
- `/analytics/historical` - Historical data
- `/settings` - Platform settings

## Troubleshooting

If you still see connection errors:

1. Make sure the backend is running on port 5001
2. Check that no other service is using port 5001
3. Restart both frontend and backend

The application is now fully functional! 🎉

