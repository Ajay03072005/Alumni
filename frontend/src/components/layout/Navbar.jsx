import React from 'react';
import { Link } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from '@mui/material';
import { School } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import StudentNavbar from './StudentNavbar';
import AlumniNavbar from './AlumniNavbar';
import AdminNavbar from './AdminNavbar';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, isAlumni, isStudent } = useAuth();

  // If user is not logged in, show basic navbar
  if (!isAuthenticated) {
    return (
      <AppBar position="static" color="primary">
        <Toolbar>
          <School sx={{ mr: 2 }} />
          <Typography 
            variant="h6" 
            component={Link} 
            to="/" 
            sx={{ 
              flexGrow: 1, 
              textDecoration: 'none', 
              color: 'inherit',
              fontWeight: 'bold'
            }}
          >
            Alumni Association
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/register"
              variant="outlined"
              sx={{ borderColor: 'white', color: 'white' }}
            >
              Register
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    );
  }

  // Render appropriate navbar based on user role
  if (isStudent) {
    return <StudentNavbar />;
  }
  
  if (isAlumni) {
    return <AlumniNavbar />;
  }
  
  if (isAdmin) {
    return <AdminNavbar />;
  }

  // Fallback for unknown roles
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <School sx={{ mr: 2 }} />
        <Typography 
          variant="h6" 
          component={Link} 
          to="/" 
          sx={{ 
            flexGrow: 1, 
            textDecoration: 'none', 
            color: 'inherit',
            fontWeight: 'bold'
          }}
        >
          Alumni Association
        </Typography>
        <Button color="inherit" component={Link} to="/profile">
          Profile
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
