import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteChart } from '../../store/slices/chartsSlice';
import { BarChart3, LineChart, PieChart, Trash2, Download } from 'lucide-react';

const RecentCharts = () => {
  const { charts } = useSelector((state) => state.charts);
  const dispatch = useDispatch();

  const getChartIcon = (type) => {
    switch (type) {
      case 'line':
        return LineChart;
      case 'pie':
        return PieChart;
      default:
        return BarChart3;
    }
  };

  const handleDelete = (chartId) => {
    if (window.confirm('Are you sure you want to delete this chart?')) {
      dispatch(deleteChart(chartId));
    }
  };

  const handleDownload = (chart) => {
    // Simulate download functionality
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(chart, null, 2));
    link.download = `${chart.title}.json`;
    link.click();
  };

  if (charts.length === 0) {
    return (
      <div className="text-center py-12">
        <BarChart3 className="mx-auto h-16 w-16 text-gray-400 mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">No Charts Created</h3>
        <p className="text-gray-300">Create your first chart by analyzing an uploaded Excel file.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {charts.map((chart) => {
        const IconComponent = getChartIcon(chart.type);
        return (
          <div
            key={chart.id}
            className="bg-white/10 rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-purple-500/20">
                <IconComponent className="h-6 w-6 text-purple-400" />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleDownload(chart)}
                  className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/20 rounded-lg transition-colors"
                >
                  <Download className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(chart.id)}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-white mb-2">{chart.title}</h3>
            <p className="text-sm text-gray-300 mb-2">
              {chart.xAxis} vs {chart.yAxis}
            </p>
            <p className="text-xs text-gray-400">
              Created: {new Date(chart.createdAt).toLocaleDateString()}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default RecentCharts;