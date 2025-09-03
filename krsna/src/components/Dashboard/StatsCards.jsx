import React from 'react';
import { useSelector } from 'react-redux';
import { useAuth } from '../../contexts/AuthContext';
import { FileText, BarChart3, TrendingUp, Database, Users, Shield } from 'lucide-react';

const StatsCards = () => {
  const { uploadedFiles } = useSelector((state) => state.files);
  const { charts } = useSelector((state) => state.charts);
  const { user } = useAuth();

  const userStats = [
    {
      title: 'Total Files',
      value: uploadedFiles.length,
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Charts Created',
      value: charts.length,
      icon: BarChart3,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Data Points',
      value: uploadedFiles.reduce((acc, file) => acc + (file.rowCount || 0), 0),
      icon: Database,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Analysis Score',
      value: Math.round(Math.random() * 40 + 60),
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const adminStats = [
    {
      title: 'Total Users',
      value: JSON.parse(localStorage.getItem('system_users') || '[]').length || 3,
      icon: Users,
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      title: 'System Files',
      value: uploadedFiles.length,
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total Charts',
      value: charts.length,
      icon: BarChart3,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Admin Access',
      value: '100%',
      icon: Shield,
      color: 'from-red-500 to-red-600',
    },
  ];

  const stats = user?.role === 'admin' ? adminStats : userStats;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200"
          >
            <div className="flex items-center">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-300">{stat.title}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;