import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addChart } from '../../store/slices/chartsSlice';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { Download, BarChart3, LineChart, PieChart } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ChartGenerator = ({ file }) => {
  const [chartType, setChartType] = useState('bar');
  const [xAxis, setXAxis] = useState('');
  const [yAxis, setYAxis] = useState('');
  const [chartTitle, setChartTitle] = useState('');
  const chartRef = useRef();
  const dispatch = useDispatch();

  useEffect(() => {
    if (file.headers.length > 0) {
      setXAxis(file.headers[0]);
      if (file.headers.length > 1) {
        setYAxis(file.headers[1]);
      }
      setChartTitle(`${file.headers[1] || 'Data'} by ${file.headers[0] || 'Category'}`);
    }
  }, [file]);

  const generateChartData = () => {
    if (!xAxis || !yAxis) return null;

    const xIndex = file.headers.indexOf(xAxis);
    const yIndex = file.headers.indexOf(yAxis);

    const labels = file.data.slice(0, 20).map(row => row[xIndex]?.toString() || '');
    const data = file.data.slice(0, 20).map(row => {
      const value = row[yIndex];
      return typeof value === 'number' ? value : parseFloat(value) || 0;
    });

    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
      '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
    ];

    return {
      labels,
      datasets: [{
        label: yAxis,
        data,
        backgroundColor: chartType === 'pie' 
          ? colors.slice(0, data.length)
          : colors[0] + '80',
        borderColor: colors[0],
        borderWidth: 2,
        tension: 0.4,
      }],
    };
  };

  const chartData = generateChartData();

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#ffffff',
        },
      },
      title: {
        display: true,
        text: chartTitle,
        color: '#ffffff',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
    },
    scales: chartType !== 'pie' ? {
      x: {
        ticks: {
          color: '#ffffff',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      y: {
        ticks: {
          color: '#ffffff',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    } : {},
  };

  const handleSaveChart = () => {
    const chartData = {
      id: Date.now().toString(),
      title: chartTitle,
      type: chartType,
      xAxis,
      yAxis,
      fileId: file.id,
      fileName: file.name,
      createdAt: new Date().toISOString(),
      data: generateChartData(),
    };

    dispatch(addChart(chartData));
    alert('Chart saved successfully!');
  };

  const handleDownload = () => {
    const canvas = chartRef.current?.canvas;
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `${chartTitle}.png`;
      link.click();
    }
  };

  const chartTypes = [
    { id: 'bar', label: 'Bar Chart', icon: BarChart3 },
    { id: 'line', label: 'Line Chart', icon: LineChart },
    { id: 'pie', label: 'Pie Chart', icon: PieChart },
  ];

  return (
    <div className="space-y-6">
      {/* Chart Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Chart Type</label>
          <div className="grid grid-cols-3 gap-2">
            {chartTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setChartType(type.id)}
                  className={`flex flex-col items-center p-3 rounded-lg border transition-all ${
                    chartType === type.id
                      ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                      : 'border-white/30 text-gray-300 hover:border-white/50'
                  }`}
                >
                  <IconComponent className="h-5 w-5 mb-1" />
                  <span className="text-xs">{type.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">X-Axis</label>
          <select
            value={xAxis}
            onChange={(e) => setXAxis(e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {file.headers.map((header) => (
              <option key={header} value={header} className="bg-gray-800">
                {header}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Y-Axis</label>
          <select
            value={yAxis}
            onChange={(e) => setYAxis(e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {file.headers.map((header) => (
              <option key={header} value={header} className="bg-gray-800">
                {header}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Chart Title</label>
          <input
            type="text"
            value={chartTitle}
            onChange={(e) => setChartTitle(e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter chart title"
          />
        </div>
      </div>

      {/* Chart Display */}
      {chartData && (
        <div className="bg-white/5 rounded-xl p-6 border border-white/20">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">Generated Chart</h3>
            <div className="flex space-x-2">
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
              <button
                onClick={handleSaveChart}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Save Chart
              </button>
            </div>
          </div>

          <div className="h-96">
            {chartType === 'bar' && <Bar ref={chartRef} data={chartData} options={chartOptions} />}
            {chartType === 'line' && <Line ref={chartRef} data={chartData} options={chartOptions} />}
            {chartType === 'pie' && <Pie ref={chartRef} data={chartData} options={chartOptions} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartGenerator;