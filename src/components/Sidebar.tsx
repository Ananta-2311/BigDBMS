import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  LineChart, 
  Play, 
  AlertTriangle, 
  Settings, 
  HelpCircle,
  LogOut
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/data-sources', icon: <Database size={20} />, label: 'Data Sources' },
    { path: '/analytics', icon: <LineChart size={20} />, label: 'Analytics' },
    { path: '/jobs', icon: <Play size={20} />, label: 'Jobs' },
    { path: '/alerts', icon: <AlertTriangle size={20} />, label: 'Alerts' },
    { path: '/settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-5 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <Database className="text-blue-400" size={24} />
          <h1 className="text-xl font-bold">DataSpark</h1>
        </div>
        <p className="text-xs text-gray-400 mt-1">Big Data Analytics Platform</p>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center px-5 py-3 text-sm ${
                  location.pathname === item.path
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center space-x-3 mb-4">
          <HelpCircle size={20} className="text-gray-400" />
          <span className="text-sm text-gray-300">Help & Support</span>
        </div>
        <div className="flex items-center space-x-3">
          <LogOut size={20} className="text-gray-400" />
          <span className="text-sm text-gray-300">Logout</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;