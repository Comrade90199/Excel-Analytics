import { createSlice } from '@reduxjs/toolkit';

const filesSlice = createSlice({
  name: 'files',
  initialState: {
    uploadedFiles: JSON.parse(localStorage.getItem('uploadedFiles') || '[]'),
    currentFile: null,
  },
  reducers: {
    addFile: (state, action) => {
      state.uploadedFiles.unshift(action.payload);
      localStorage.setItem('uploadedFiles', JSON.stringify(state.uploadedFiles));
    },
    setCurrentFile: (state, action) => {
      state.currentFile = action.payload;
    },
    deleteFile: (state, action) => {
      state.uploadedFiles = state.uploadedFiles.filter(file => file.id !== action.payload);
      localStorage.setItem('uploadedFiles', JSON.stringify(state.uploadedFiles));
    },
  },
});

export const { addFile, setCurrentFile, deleteFile } = filesSlice.actions;
export default filesSlice.reducer;