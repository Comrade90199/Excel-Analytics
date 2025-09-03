import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteFile } from '../../store/slices/filesSlice';
import { FileSpreadsheet, BarChart3, Trash2, Calendar, Database } from 'lucide-react';

const FileList = () => {
  const { uploadedFiles } = useSelector((state) => state.files);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleAnalyze = (fileId) => {
    navigate(`/analytics/${fileId}`);
  };

  const handleDelete = (fileId) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      dispatch(deleteFile(fileId));
    }
  };

  if (uploadedFiles.length === 0) {
    return (
      <div className="text-center py-12">
        <FileSpreadsheet className="mx-auto h-16 w-16 text-gray-400 mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">No Files Uploaded</h3>
        <p className="text-gray-300">Upload your first Excel file to get started with data analysis.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {uploadedFiles.map((file) => (
        <div
          key={file.id}
          className="bg-white/10 rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-lg bg-green-500/20">
                <FileSpreadsheet className="h-6 w-6 text-green-400" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white">{file.name}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-300 mt-1">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(file.uploadDate)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Database className="h-4 w-4" />
                    <span>{file.rowCount} rows × {file.columnCount} columns</span>
                  </div>
                  <span>{formatFileSize(file.size)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleAnalyze(file.id)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Analyze</span>
              </button>
              
              <button
                onClick={() => handleDelete(file.id)}
                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FileList;