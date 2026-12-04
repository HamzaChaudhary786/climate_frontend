import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor for uniform error messages
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'An unexpected error occurred. Please try again.';
    if (error.response) {
      if (error.response.data && error.response.data.detail) {
        message = typeof error.response.data.detail === 'string'
          ? error.response.data.detail
          : JSON.stringify(error.response.data.detail);
      } else if (error.response.data && error.response.data.message) {
        message = error.response.data.message;
      } else if (error.response.status === 404) {
        message = 'The requested resource was not found on the server.';
      } else if (error.response.status === 500) {
        message = 'Backend server error. Please check server logs.';
      }
    } else if (error.request) {
      message = `Cannot connect to backend server at ${BASE_URL}. Ensure the FastAPI server is running.`;
    }
    const customError = new Error(message);
    customError.status = error.response ? error.response.status : null;
    customError.data = error.response ? error.response.data : null;
    return Promise.reject(customError);
  }
);

export const api = {
  checkHealth: async () => {
    const res = await apiClient.get('/health');
    return res.data;
  },

  getDistricts: async () => {
    const res = await apiClient.get('/api/v1/districts');
    return res.data;
  },

  getDistrict: async (name) => {
    const res = await apiClient.get(`/api/v1/districts/${encodeURIComponent(name)}`);
    return res.data;
  },

  getDistrictFeatures: async (name, year) => {
    const res = await apiClient.get(`/api/v1/districts/${encodeURIComponent(name)}/features`, {
      params: { year },
    });
    return res.data;
  },

  getAnalyticsOverview: async () => {
    const res = await apiClient.get('/api/v1/analytics/overview');
    return res.data;
  },

  getProductionAnalytics: async () => {
    const res = await apiClient.get('/api/v1/analytics/production');
    return res.data;
  },

  getClimateAnalytics: async () => {
    const res = await apiClient.get('/api/v1/analytics/climate');
    return res.data;
  },

  getHistoricalRecords: async (params = {}) => {
    const res = await apiClient.get('/api/v1/historical', { params });
    return res.data;
  },

  predictWheat: async (payload) => {
    const res = await apiClient.post('/api/v1/predict', payload);
    return res.data;
  },
};

export default apiClient;
