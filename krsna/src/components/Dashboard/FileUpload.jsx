import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useDispatch } from 'react-redux';
import { addFile } from '../../store/slices/filesSlice';
import { parseExcelFile } from '../../utils/excelParser';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';

const FileUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const dispatch = useDispatch();

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);
    setUploadStatus(null);

    try {
      const parsedData = await parseExcelFile(file);
      const fileData = {
        id: Date.now().toString(),
        name: file.name,
        size: file.size,
        uploadDate: new Date().toISOString(),
        data: parsedData.data,
        headers: parsedData.headers,
        rowCount: parsedData.data.length,
        columnCount: parsedData.headers.length,
      };

      dispatch(addFile(fileData));
      setUploadStatus({ type: 'success', message: 'File uploaded and parsed successfully!' });
    } catch (error) {
      console.error('Error parsing file:', error);
      setUploadStatus({ type: 'error', message: 'Failed to parse Excel file. Please try again.' });
    }

    setUploading(false);
  }, [dispatch]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    },
    multiple: false,
  });

  return (
    <div className="space-y-6">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragActive
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-white/30 hover:border-white/50 bg-white/5 hover:bg-white/10'
        }`}
      >
        <input {...getInputProps()} />
        
        {uploading ? (
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="text-white">Processing your file...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4">
            <div className="p-4 rounded-full bg-blue-500/20">
              {isDragActive ? (
                <Upload className="h-8 w-8 text-blue-400" />
              ) : (
                <FileSpreadsheet className="h-8 w-8 text-blue-400" />
              )}
            </div>
            
            <div>
              <p className="text-xl font-semibold text-white mb-2">
                {isDragActive ? 'Drop your Excel file here' : 'Upload Excel File'}
              </p>
              <p className="text-gray-300 text-sm">
                Drag and drop your .xlsx or .xls file here, or click to browse
              </p>
            </div>
            
            <div className="flex items-center space-x-4 text-xs text-gray-400">
              <span>Supported: .xlsx, .xls</span>
              <span>•</span>
              <span>Max size: 10MB</span>
            </div>
          </div>
        )}
      </div>

      {uploadStatus && (
        <div className={`flex items-center space-x-3 p-4 rounded-lg ${
          uploadStatus.type === 'success' 
            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
            : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          {uploadStatus.type === 'success' ? (
            <CheckCircle className="h-5 w-5" />
          ) : (
            <AlertCircle className="h-5 w-5" />
          )}
          <p>{uploadStatus.message}</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;