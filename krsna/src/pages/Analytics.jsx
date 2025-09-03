import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentFile } from '../store/slices/filesSlice';
import ChartGenerator from '../components/Analytics/ChartGenerator';
import DataPreview from '../components/Analytics/DataPreview';
import ChartControls from '../components/Analytics/ChartControls';
import { BarChart3, Table, Settings } from 'lucide-react';

const Analytics = () => {
  const { fileId } = useParams();
  const { uploadedFiles, currentFile } = useSelector((state) => state.files);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('chart');

  useEffect(() => {
    const file = uploadedFiles.find(f => f.id === fileId);
    if (file) {
      dispatch(setCurrentFile(file));
    }
  }, [fileId, uploadedFiles, dispatch]);

  if (!currentFile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white">Loading file data...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'chart', label: 'Chart Generator', icon: BarChart3 },
    { id: 'data', label: 'Data Preview', icon: Table },
    { id: 'controls', label: 'Controls', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Analytics: {currentFile.name}</h1>
        <p className="text-gray-300">
          {currentFile.rowCount} rows × {currentFile.columnCount} columns
        </p>
      </div>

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
          {activeTab === 'chart' && <ChartGenerator file={currentFile} />}
          {activeTab === 'data' && <DataPreview file={currentFile} />}
          {activeTab === 'controls' && <ChartControls file={currentFile} />}
        </div>
      </div>
    </div>
  );
};

export default Analytics;