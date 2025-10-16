import React from 'react';
import { 
  Database, 
  Cpu, 
  Timer, 
  Activity,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { MetricCard as MetricCardType } from '../types';

interface MetricCardProps {
  metric: MetricCardType;
}

const MetricCard: React.FC<MetricCardProps> = ({ metric }) => {
  const getIcon = () => {
    switch (metric.icon) {
      case 'database':
        return <Database className="text-blue-500" size={24} />;
      case 'cpu':
        return <Cpu className="text-purple-500" size={24} />;
      case 'timer':
        return <Timer className="text-green-500" size={24} />;
      case 'activity':
        return <Activity className="text-red-500" size={24} />;
      default:
        return <Database className="text-blue-500" size={24} />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-5">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500 font-medium">{metric.title}</p>
          <p className="text-2xl font-bold mt-1">{metric.value}</p>
        </div>
        <div className="p-2 rounded-lg bg-gray-100">
          {getIcon()}
        </div>
      </div>
      <div className="mt-4 flex items-center">
        {metric.change > 0 ? (
          <>
            <TrendingUp className="text-green-500 mr-1" size={16} />
            <span className="text-green-500 text-sm font-medium">{metric.change}%</span>
          </>
        ) : (
          <>
            <TrendingDown className="text-red-500 mr-1" size={16} />
            <span className="text-red-500 text-sm font-medium">{Math.abs(metric.change)}%</span>
          </>
        )}
        <span className="text-gray-500 text-sm ml-1">from last period</span>
      </div>
    </div>
  );
};

export default MetricCard;