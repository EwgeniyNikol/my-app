import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  currentItem: null,
  loading: false,
  error: null
};

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    fetchServicesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchServicesSuccess: (state, action) => {
      state.items = action.payload;
      state.loading = false;
    },
    fetchServicesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchServiceDetailsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchServiceDetailsSuccess: (state, action) => {
      state.currentItem = action.payload;
      state.loading = false;
    },
    fetchServiceDetailsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    }
  }
});

export const {
  fetchServicesStart,
  fetchServicesSuccess,
  fetchServicesFailure,
  fetchServiceDetailsStart,
  fetchServiceDetailsSuccess,
  fetchServiceDetailsFailure
} = servicesSlice.actions;

export default servicesSlice.reducer;

// Action creators
export const fetchServices = () => ({
  type: 'services/fetchServices'
});

export const fetchServiceDetails = (id) => ({
  type: 'services/fetchServiceDetails',
  payload: id
});
