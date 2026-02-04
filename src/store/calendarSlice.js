import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
  events: [],
  notifications: []
};

const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    addEvent: (state, action) => {
      const newEvent = {
        id: uuidv4(),
        ...action.payload,
        notified: false,
        startedNotified: false
      };
      state.events.push(newEvent);
    },
    updateEvent: (state, action) => {
      const index = state.events.findIndex(e => e.id === action.payload.id);
      if (index !== -1) {
        state.events[index] = { ...state.events[index], ...action.payload };
      }
    },
    deleteEvent: (state, action) => {
      state.events = state.events.filter(e => e.id !== action.payload);
    },
    setNotification: (state, action) => {
      const notification = {
        id: uuidv4(),
        message: action.payload.message,
        type: action.payload.type,
        timestamp: new Date().toISOString()
      };
      state.notifications.push(notification);
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    }
  }
});

export const { addEvent, updateEvent, deleteEvent, setNotification, removeNotification } = calendarSlice.actions;
export default calendarSlice.reducer;
