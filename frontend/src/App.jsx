import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AlumniDirectory from './pages/alumni/AlumniDirectory';
import Events from './pages/events/Events';
import JobBoard from './pages/jobs/JobBoard';
import Profile from './pages/profile/Profile';
import Dashboard from './pages/admin/Dashboard';
import RoleDemo from './components/demo/RoleDemo';
// Student Module Components
import { 
  StudentDashboard, 
  AcademicRecords, 
  JobSearch, 
  EventRegistration, 
  AlumniNetwork 
} from './pages/student';
// Alumni Module Components
import { 
  AlumniDashboard, 
  AlumniProfile, 
  EventHosting, 
  JobPosting, 
  AlumniNetworking, 
  MentorshipProgram, 
  DirectoryAccess 
} from './pages/alumni';
// Admin Module Components
import { 
  AdminDashboard,
  UserManagement,
  Analytics,
  ContentModeration,
  SystemSettings
} from './pages/admin';
import './App.css';

// Create Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <div className="App">
            {/* Test div to check if app is rendering */}
            <div style={{ backgroundColor: 'red', color: 'white', padding: '10px' }}>
              APP IS RENDERING - THIS SHOULD BE VISIBLE
            </div>
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/alumni" element={<AlumniDirectory />} />
                <Route path="/events" element={<Events />} />
                <Route path="/jobs" element={<JobBoard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<Dashboard />} />
                <Route path="/demo" element={<RoleDemo />} />
                
                {/* Student Module Routes */}
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/academics" element={<AcademicRecords />} />
                <Route path="/student/jobs" element={<JobSearch />} />
                <Route path="/student/events" element={<EventRegistration />} />
                <Route path="/student/network" element={<AlumniNetwork />} />
                
                {/* Alumni Module Routes */}
                <Route path="/alumni/dashboard" element={<AlumniDashboard />} />
                <Route path="/alumni/profile" element={<AlumniProfile />} />
                <Route path="/alumni/events" element={<EventHosting />} />
                <Route path="/alumni/jobs" element={<JobPosting />} />
                <Route path="/alumni/networking" element={<AlumniNetworking />} />
                <Route path="/alumni/mentorship" element={<MentorshipProgram />} />
                <Route path="/alumni/directory" element={<DirectoryAccess />} />
                
                {/* Admin Module Routes */}
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<UserManagement />} />
                <Route path="/admin/analytics" element={<Analytics />} />
                <Route path="/admin/moderation" element={<ContentModeration />} />
                <Route path="/admin/settings" element={<SystemSettings />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;