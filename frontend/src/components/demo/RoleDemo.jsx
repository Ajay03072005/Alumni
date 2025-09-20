import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Grid, 
  Chip 
} from '@mui/material';
import { 
  Person, 
  School, 
  AdminPanelSettings 
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const RoleDemo = () => {
  const { user, updateUser } = useAuth();

  const simulateRole = (role) => {
    const mockUser = {
      id: 1,
      name: 'Demo User',
      email: 'demo@example.com',
      role: role,
      profilePicture: null
    };
    updateUser(mockUser);
  };

  const roles = [
    {
      name: 'Student',
      value: 'student',
      color: 'primary',
      icon: <School />,
      description: 'Access student dashboard, academic records, job search, events, and alumni network'
    },
    {
      name: 'Alumni',
      value: 'alumni',
      color: 'secondary',
      icon: <Person />,
      description: 'Access alumni dashboard, profile management, job posting, event hosting, networking, and mentorship'
    },
    {
      name: 'Admin',
      value: 'admin',
      color: 'error',
      icon: <AdminPanelSettings />,
      description: 'Access admin dashboard, user management, analytics, content moderation, and system settings'
    }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom align="center">
        Role-Based Navigation Demo
      </Typography>
      
      <Typography variant="body1" paragraph align="center" color="text.secondary">
        Click on a role below to simulate different user types and see how the navigation changes.
      </Typography>

      {user && (
        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Typography variant="h6">
            Current Role: 
            <Chip 
              label={user.role} 
              color={
                user.role === 'admin' ? 'error' : 
                user.role === 'student' ? 'primary' : 'secondary'
              } 
              sx={{ ml: 1 }} 
            />
          </Typography>
        </Box>
      )}

      <Grid container spacing={3} justifyContent="center">
        {roles.map((role) => (
          <Grid item xs={12} md={4} key={role.value}>
            <Card 
              sx={{ 
                height: '100%',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 3
                }
              }}
              onClick={() => simulateRole(role.value)}
            >
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Box sx={{ mb: 2, color: `${role.color}.main` }}>
                  {React.cloneElement(role.icon, { sx: { fontSize: 48 } })}
                </Box>
                
                <Typography variant="h5" gutterBottom>
                  {role.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" paragraph>
                  {role.description}
                </Typography>
                
                <Button 
                  variant="contained" 
                  color={role.color}
                  fullWidth
                  onClick={() => simulateRole(role.value)}
                >
                  Switch to {role.name}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Navigation Features by Role:
        </Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" color="primary.main" gutterBottom>
              <School sx={{ mr: 1, verticalAlign: 'middle' }} />
              Student Navigation
            </Typography>
            <ul>
              <li>Student Dashboard</li>
              <li>Academic Records</li>
              <li>Job Search</li>
              <li>Event Registration</li>
              <li>Alumni Network</li>
            </ul>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" color="secondary.main" gutterBottom>
              <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
              Alumni Navigation
            </Typography>
            <ul>
              <li>Alumni Dashboard</li>
              <li>Profile Management</li>
              <li>Job Posting</li>
              <li>Event Hosting</li>
              <li>Networking Hub</li>
              <li>Mentorship Program</li>
              <li>Directory Access</li>
            </ul>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" color="error.main" gutterBottom>
              <AdminPanelSettings sx={{ mr: 1, verticalAlign: 'middle' }} />
              Admin Navigation
            </Typography>
            <ul>
              <li>Admin Dashboard</li>
              <li>User Management</li>
              <li>Analytics</li>
              <li>Content Moderation</li>
              <li>System Settings</li>
            </ul>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default RoleDemo;