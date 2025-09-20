import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  changePassword: (passwordData) => api.put('/auth/change-password', passwordData),
};

// Student API calls
export const studentAPI = {
  getDashboard: () => api.get('/students/dashboard'),
  getAcademicRecords: () => api.get('/students/academic-records'),
  updateAcademicRecords: (data) => api.put('/students/academic-records', data),
  getJobs: (filters) => api.get('/students/jobs', { params: filters }),
  applyForJob: (jobId, applicationData) => api.post(`/students/jobs/${jobId}/apply`, applicationData),
  getEvents: (filters) => api.get('/students/events', { params: filters }),
  registerForEvent: (eventId) => api.post(`/students/events/${eventId}/register`),
  getAlumniNetwork: (filters) => api.get('/students/alumni-network', { params: filters }),
  connectWithAlumni: (alumniId) => api.post(`/students/alumni-network/${alumniId}/connect`),
};

// Alumni API calls
export const alumniAPI = {
  getDashboard: () => api.get('/alumni/dashboard'),
  getProfile: () => api.get('/alumni/profile'),
  updateProfile: (profileData) => api.put('/alumni/profile', profileData),
  getEvents: () => api.get('/alumni/events'),
  createEvent: (eventData) => api.post('/alumni/events', eventData),
  updateEvent: (eventId, eventData) => api.put(`/alumni/events/${eventId}`, eventData),
  deleteEvent: (eventId) => api.delete(`/alumni/events/${eventId}`),
  getJobs: () => api.get('/alumni/jobs'),
  postJob: (jobData) => api.post('/alumni/jobs', jobData),
  updateJob: (jobId, jobData) => api.put(`/alumni/jobs/${jobId}`, jobData),
  deleteJob: (jobId) => api.delete(`/alumni/jobs/${jobId}`),
  getNetworking: () => api.get('/alumni/networking'),
  getMentorshipPrograms: () => api.get('/alumni/mentorship'),
  createMentorshipProgram: (programData) => api.post('/alumni/mentorship', programData),
  getDirectory: (filters) => api.get('/alumni/directory', { params: filters }),
};

// Admin API calls
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (filters) => api.get('/admin/users', { params: filters }),
  updateUser: (userId, userData) => api.put(`/admin/users/${userId}`, userData),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  getAnalytics: () => api.get('/admin/analytics'),
  getSystemSettings: () => api.get('/admin/settings'),
  updateSystemSettings: (settings) => api.put('/admin/settings', settings),
  moderateContent: (contentId, action) => api.post(`/admin/moderate/${contentId}`, { action }),
};

// General API calls
export const generalAPI = {
  uploadFile: (file, type) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getNotifications: () => api.get('/notifications'),
  markNotificationAsRead: (notificationId) => api.put(`/notifications/${notificationId}/read`),
  sendMessage: (messageData) => api.post('/messages', messageData),
  getConversations: () => api.get('/conversations'),
  getMessages: (conversationId) => api.get(`/conversations/${conversationId}/messages`),
};

export default api;