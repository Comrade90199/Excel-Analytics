import React, { useState } from 'react';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import FileUpload from '../components/Dashboard/FileUpload';
import FileList from '../components/Dashboard/FileList';
import StatsCards from '../components/Dashboard/StatsCards';
import RecentCharts from '../components/Dashboard/RecentCharts';
import { Upload, FileText, BarChart3, Users, Settings, Shield } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('upload');
  const { uploadedFiles } = useSelector((state) => state.files);
  const { charts } = useSelector((state) => state.charts);
  const { user } = useAuth();

  // Define tabs based on user role
  const getTabs = () => {
    if (user?.role === 'admin') {
      return [
        { id: 'overview', label: 'System Overview', icon: Shield },
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'files', label: 'All Files', icon: FileText },
        { id: 'charts', label: 'All Charts', icon: BarChart3 },
      ];
    } else {
      return [
        { id: 'upload', label: 'Upload', icon: Upload },
        { id: 'files', label: 'My Files', icon: FileText },
        { id: 'charts', label: 'My Charts', icon: BarChart3 },
      ];
    }
  };

  const tabs = getTabs();

  // Set default tab based on role
  useEffect(() => {
    if (user?.role === 'admin') {
      setActiveTab('overview');
    } else {
      setActiveTab('upload');
    }
  }, [user]);

  // Render content based on active tab and user role
  const renderTabContent = () => {
    if (user?.role === 'admin') {
      switch (activeTab) {
        case 'overview':
          return <AdminOverview />;
        case 'users':
          return <UserManagement />;
        case 'files':
          return <FileList />;
        case 'charts':
          return <RecentCharts />;
        default:
          return <AdminOverview />;
      }
    } else {
      switch (activeTab) {
        case 'upload':
          return <FileUpload />;
        case 'files':
          return <FileList />;
        case 'charts':
          return <RecentCharts />;
        default:
          return <FileUpload />;
      }
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {user?.role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}
            </h1>
            <p className="text-gray-300">
              {user?.role === 'admin' 
                ? 'Manage users and monitor system performance' 
                : 'Analyze your Excel data with powerful visualizations'
              }
            </p>
          </div>
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Settings className="h-4 w-4" />
              <span>Full Admin Panel</span>
            </Link>
          )}
        </div>
      </div>

      <StatsCards />

      <div className="mt-8">
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden">
          <div className="border-b border-white/20">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-400'
                        : 'border-transparent text-gray-300 hover:text-white hover:border-gray-300'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Overview Component
const AdminOverview = () => {
  const users = JSON.parse(localStorage.getItem('system_users') || '[]');
  const { uploadedFiles } = useSelector((state) => state.files);
  const { charts } = useSelector((state) => state.charts);

  return (
    <div className="space-y-6">
      <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-4 mb-6">
        <h2 className="text-xl font-semibold text-blue-400 mb-2">🛡️ Administrator Dashboard</h2>
        <p className="text-blue-300">You are viewing the system-wide administrative interface.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/10 rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-gray-300">System running smoothly</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-sm text-gray-300">{users.length || 3} active users</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span className="text-sm text-gray-300">{uploadedFiles.length} files uploaded</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              <span className="text-sm text-gray-300">{charts.length} charts created</span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Link
              to="/admin"
              className="block w-full text-left px-3 py-2 text-sm text-blue-400 hover:bg-white/10 rounded-lg transition-colors"
            >
              Manage Users
            </Link>
            <button className="block w-full text-left px-3 py-2 text-sm text-green-400 hover:bg-white/10 rounded-lg transition-colors">
              System Settings
            </button>
            <button className="block w-full text-left px-3 py-2 text-sm text-orange-400 hover:bg-white/10 rounded-lg transition-colors">
              View Logs
            </button>
          </div>
        </div>

        <div className="bg-white/10 rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">System Health</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-300">CPU Usage</span>
              <span className="text-sm text-green-400">12%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-300">Memory</span>
              <span className="text-sm text-blue-400">45%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-300">Storage</span>
              <span className="text-sm text-orange-400">23%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// User Management Component for Dashboard
const UserManagement = () => {
  const users = JSON.parse(localStorage.getItem('system_users') || '[]');
  
  // If no users in localStorage, show default users
  const defaultUsers = users.length > 0 ? users : [
    { id: '1', name: 'Admin User', email: 'admin@excel.com', role: 'admin', createdAt: new Date().toISOString() },
    { id: '2', name: 'Regular User', email: 'user@excel.com', role: 'user', createdAt: new Date().toISOString() },
    { id: '3', name: 'John Doe', email: 'john@excel.com', role: 'user', createdAt: new Date().toISOString() },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
        <h2 className="text-lg font-semibold text-green-400 mb-2">👥 User Management Overview</h2>
        <p className="text-green-300">Quick preview of system users. Visit the full admin panel for complete management.</p>
      </div>
      
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">User Management</h3>
        <Link
          to="/admin"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Full Admin Panel
        </Link>
      </div>
      
      <div className="bg-white/5 rounded-xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-white/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {defaultUsers.slice(0, 5).map((user) => (
                <tr key={user.id} className="hover:bg-white/5">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-white">{user.name}</div>
                      <div className="text-sm text-gray-300">{user.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.role === 'admin' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400">
                    Active
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;