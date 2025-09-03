import { configureStore } from '@reduxjs/toolkit';
import filesReducer from './slices/filesSlice';
import chartsReducer from './slices/chartsSlice';

export const store = configureStore({
  reducer: {
    files: filesReducer,
    charts: chartsReducer,
  },
});