import { createSlice } from '@reduxjs/toolkit';

const chartsSlice = createSlice({
  name: 'charts',
  initialState: {
    charts: JSON.parse(localStorage.getItem('charts') || '[]'),
    currentChart: null,
  },
  reducers: {
    addChart: (state, action) => {
      state.charts.unshift(action.payload);
      localStorage.setItem('charts', JSON.stringify(state.charts));
    },
    setCurrentChart: (state, action) => {
      state.currentChart = action.payload;
    },
    deleteChart: (state, action) => {
      state.charts = state.charts.filter(chart => chart.id !== action.payload);
      localStorage.setItem('charts', JSON.stringify(state.charts));
    },
  },
});

export const { addChart, setCurrentChart, deleteChart } = chartsSlice.actions;
export default chartsSlice.reducer;