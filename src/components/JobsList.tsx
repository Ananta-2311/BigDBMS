import React from 'react';
import { Job } from '../types';
import { Play, CheckCircle, XCircle, Clock, Cpu, Code, Database } from 'lucide-react';

interface JobsListProps {
  jobs: Job[];
}

const JobsList: React.FC<JobsListProps> = ({ jobs }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Play className="text-blue-500" size={16} />;
      case 'completed':
        return <CheckCircle className="text-green-500" size={16} />;
      case 'failed':
        return <XCircle className="text-red-500" size={16} />;
      case 'scheduled':
        return <Clock className="text-yellow-500" size={16} />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'spark':
        return <Cpu className="text-orange-500" size={16} />;
      case 'python':
        return <Code className="text-blue-500" size={16} />;
      case 'etl':
        return <Database className="text-purple-500" size={16} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold">Processing Jobs</h2>
        <p className="text-sm text-gray-500">Monitor your data processing tasks</p>
      </div>
      <div className="overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {jobs.map((job) => (
            <li key={job.id} className="p-5 hover:bg-gray-50">
              <div className="flex justify-between items-center">
                <div>
                  <div className="flex items-center">
                    {getStatusIcon(job.status)}
                    <span className="ml-2 font-medium text-gray-900">{job.name}</span>
                    <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium capitalize" 
                          style={{ 
                            backgroundColor: job.status === 'running' ? '#EFF6FF' : 
                                            job.status === 'completed' ? '#ECFDF5' : 
                                            job.status === 'failed' ? '#FEF2F2' : '#FFFBEB',
                            color: job.status === 'running' ? '#1D4ED8' : 
                                  job.status === 'completed' ? '#047857' : 
                                  job.status === 'failed' ? '#B91C1C' : '#B45309'
                          }}>
                      {job.status}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center text-sm text-gray-500">
                    {getTypeIcon(job.type)}
                    <span className="ml-1 capitalize">{job.type}</span>
                    <span className="mx-2">•</span>
                    <span>Started: {formatDate(job.startTime)}</span>
                    {job.endTime && (
                      <>
                        <span className="mx-2">•</span>
                        <span>Ended: {formatDate(job.endTime)}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-32 mr-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-medium text-gray-500">Progress</span>
                      <span className="text-xs font-medium text-gray-500">{job.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full" 
                        style={{ 
                          width: `${job.progress}%`,
                          backgroundColor: job.status === 'running' ? '#3B82F6' : 
                                          job.status === 'completed' ? '#10B981' : 
                                          job.status === 'failed' ? '#EF4444' : '#F59E0B'
                        }}
                      ></div>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">Details</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default JobsList;