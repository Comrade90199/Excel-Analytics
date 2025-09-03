import React, { useState } from 'react';
import { Palette, Settings, Info, Lightbulb } from 'lucide-react';

const ChartControls = ({ file }) => {
  const [selectedColumns, setSelectedColumns] = useState([]);

  const analyzeColumn = (columnIndex) => {
    const column = file.data.map(row => row[columnIndex]).filter(val => val !== null && val !== undefined);
    const numbers = column.filter(val => !isNaN(parseFloat(val))).map(val => parseFloat(val));
    
    const analysis = {
      totalValues: column.length,
      numericValues: numbers.length,
      uniqueValues: [...new Set(column)].length,
      hasNulls: file.data.some(row => row[columnIndex] === null || row[columnIndex] === undefined),
    };

    if (numbers.length > 0) {
      analysis.min = Math.min(...numbers);
      analysis.max = Math.max(...numbers);
      analysis.average = numbers.reduce((a, b) => a + b, 0) / numbers.length;
      analysis.isNumeric = true;
    } else {
      analysis.isNumeric = false;
    }

    return analysis;
  };

  const getColumnType = (analysis) => {
    if (analysis.isNumeric) return 'Numeric';
    if (analysis.uniqueValues < analysis.totalValues * 0.5) return 'Categorical';
    return 'Text';
  };

  const getRecommendations = () => {
    const recommendations = [];
    
    const numericColumns = file.headers.filter((_, index) => {
      const analysis = analyzeColumn(index);
      return analysis.isNumeric;
    });

    const categoricalColumns = file.headers.filter((_, index) => {
      const analysis = analyzeColumn(index);
      return !analysis.isNumeric && analysis.uniqueValues < analysis.totalValues * 0.5;
    });

    if (numericColumns.length >= 2) {
      recommendations.push({
        type: 'chart',
        title: 'Scatter Plot Opportunity',
        description: `Create a scatter plot with ${numericColumns[0]} vs ${numericColumns[1]} to explore correlations.`,
        icon: '📊',
      });
    }

    if (categoricalColumns.length > 0 && numericColumns.length > 0) {
      recommendations.push({
        type: 'chart',
        title: 'Bar Chart Suggestion',
        description: `Use ${categoricalColumns[0]} as categories and ${numericColumns[0]} for values.`,
        icon: '📈',
      });
    }

    if (file.data.length > 1000) {
      recommendations.push({
        type: 'performance',
        title: 'Large Dataset Detected',
        description: 'Consider sampling your data for better chart performance.',
        icon: '⚡',
      });
    }

    return recommendations;
  };

  return (
    <div className="space-y-6">
      {/* Column Analysis */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/20">
        <div className="flex items-center space-x-2 mb-4">
          <Info className="h-5 w-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-white">Column Analysis</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {file.headers.map((header, index) => {
            const analysis = analyzeColumn(index);
            return (
              <div key={index} className="bg-white/10 rounded-lg p-4 border border-white/20">
                <h4 className="font-medium text-white mb-2">{header}</h4>
                <div className="space-y-1 text-sm text-gray-300">
                  <div>Type: <span className="text-blue-400">{getColumnType(analysis)}</span></div>
                  <div>Values: {analysis.totalValues}</div>
                  <div>Unique: {analysis.uniqueValues}</div>
                  {analysis.isNumeric && (
                    <>
                      <div>Range: {analysis.min.toFixed(2)} - {analysis.max.toFixed(2)}</div>
                      <div>Average: {analysis.average.toFixed(2)}</div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Insights & Recommendations */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/20">
        <div className="flex items-center space-x-2 mb-4">
          <Lightbulb className="h-5 w-5 text-yellow-400" />
          <h3 className="text-lg font-semibold text-white">Smart Recommendations</h3>
        </div>
        
        <div className="space-y-4">
          {getRecommendations().map((rec, index) => (
            <div key={index} className="flex items-start space-x-3 p-4 bg-white/10 rounded-lg border border-white/20">
              <div className="text-2xl">{rec.icon}</div>
              <div>
                <h4 className="font-medium text-white mb-1">{rec.title}</h4>
                <p className="text-sm text-gray-300">{rec.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart Settings */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/20">
        <div className="flex items-center space-x-2 mb-4">
          <Settings className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-white">Chart Settings</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Color Theme</label>
            <div className="grid grid-cols-4 gap-2">
              {['blue', 'green', 'purple', 'orange'].map((color) => (
                <button
                  key={color}
                  className={`h-8 rounded-lg bg-${color}-500 hover:bg-${color}-600 transition-colors`}
                />
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Chart Animation</label>
            <select className="w-full px-3 py-2 bg-white/10 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="smooth" className="bg-gray-800">Smooth</option>
              <option value="bounce" className="bg-gray-800">Bounce</option>
              <option value="none" className="bg-gray-800">None</option>
            </select>
          </div>
        </div>
      </div>

      {/* Data Summary */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-4">Data Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-400">{file.rowCount}</div>
            <div className="text-sm text-gray-300">Total Rows</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-400">{file.columnCount}</div>
            <div className="text-sm text-gray-300">Columns</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-400">
              {file.headers.filter((_, index) => analyzeColumn(index).isNumeric).length}
            </div>
            <div className="text-sm text-gray-300">Numeric</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold text-orange-400">
              {Math.round((file.size / 1024) * 100) / 100}KB
            </div>
            <div className="text-sm text-gray-300">File Size</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartControls;