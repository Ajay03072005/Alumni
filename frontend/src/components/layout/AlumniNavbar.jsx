import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useTheme,
  useMediaQuery,
  Chip
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home,
  Dashboard,
  Person,
  BusinessCenter,
  Event,
  ConnectWithoutContact,
  SupervisorAccount,
  People,
  Logout,
  Work
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const AlumniNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate('/');
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navigationItems = [
    { text: 'Home', icon: <Home />, path: '/' },
    { text: 'Dashboard', icon: <Dashboard />, path: '/alumni/dashboard' },
    { text: 'My Profile', icon: <Person />, path: '/alumni/profile' },
    { text: 'Post Jobs', icon: <BusinessCenter />, path: '/alumni/jobs' },
    { text: 'Host Events', icon: <Event />, path: '/alumni/events' },
    { text: 'Networking', icon: <ConnectWithoutContact />, path: '/alumni/networking' },
    { text: 'Mentorship', icon: <SupervisorAccount />, path: '/alumni/mentorship' },
    { text: 'Directory', icon: <People />, path: '/alumni/directory' }
  ];

  const MobileMenu = () => (
    <Drawer
      anchor="left"
      open={mobileMenuOpen}
      onClose={handleMobileMenuToggle}
    >
      <Box sx={{ width: 280 }} role="presentation">
        <Box sx={{ p: 2, bgcolor: 'secondary.main', color: 'white' }}>
          <Typography variant="h6">Alumni Hub</Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {user?.name || 'Alumni'}
          </Typography>
        </Box>
        <List>
          {navigationItems.map((item) => (
            <ListItem 
              button 
              key={item.text}
              component={Link}
              to={item.path}
              onClick={handleMobileMenuToggle}
              sx={{
                '&:hover': {
                  bgcolor: 'secondary.light',
                  color: 'white'
                }
              }}
            >
              <ListItemIcon sx={{ color: 'secondary.main' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
          <ListItem 
            button 
            component={Link} 
            to="/profile"
            onClick={handleMobileMenuToggle}
          >
            <ListItemIcon sx={{ color: 'secondary.main' }}>
              <Person />
            </ListItemIcon>
            <ListItemText primary="General Profile" />
          </ListItem>
          <ListItem button onClick={handleLogout}>
            <ListItemIcon sx={{ color: 'error.main' }}>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );

  const ProfileMenu = () => (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={handleMenuClose}
      onClick={handleMenuClose}
    >
      <MenuItem onClick={() => navigate('/alumni/dashboard')}>
        <Dashboard sx={{ mr: 1 }} />
        Alumni Dashboard
      </MenuItem>
      <MenuItem onClick={() => navigate('/alumni/profile')}>
        <Person sx={{ mr: 1 }} />
        Alumni Profile
      </MenuItem>
      <MenuItem onClick={() => navigate('/profile')}>
        <Person sx={{ mr: 1 }} />
        General Profile
      </MenuItem>
      <MenuItem onClick={handleLogout}>
        <Logout sx={{ mr: 1 }} />
        Logout
      </MenuItem>
    </Menu>
  );

  return (
    <>
      <AppBar position="static" sx={{ bgcolor: 'secondary.main' }}>
        <Toolbar>
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={handleMobileMenuToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          
          <Work sx={{ mr: 2 }} />
          <Typography 
            variant="h6" 
            component={Link} 
            to="/alumni/dashboard" 
            sx={{ 
              flexGrow: 1, 
              textDecoration: 'none', 
              color: 'inherit',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            Alumni Hub
            <Chip 
              label="Alumni" 
              size="small" 
              sx={{ 
                ml: 2, 
                bgcolor: 'rgba(255,255,255,0.2)', 
                color: 'white',
                fontWeight: 'bold'
              }} 
            />
          </Typography>

          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {navigationItems.slice(1).map((item) => (
                <Button
                  key={item.text}
                  color="inherit"
                  component={Link}
                  to={item.path}
                  startIcon={item.icon}
                  sx={{ 
                    '&:hover': { 
                      bgcolor: 'rgba(255,255,255,0.1)' 
                    },
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '0.9rem'
                  }}
                >
                  {item.text}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ ml: 2 }}>
            <IconButton
              onClick={handleProfileMenuOpen}
              color="inherit"
              sx={{ p: 0 }}
            >
              <Avatar 
                alt={user?.name || 'Alumni'} 
                src={user?.profilePicture}
                sx={{ 
                  width: 36, 
                  height: 36,
                  bgcolor: 'rgba(255,255,255,0.2)',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                {user?.name?.charAt(0) || 'A'}
              </Avatar>
            </IconButton>
            <ProfileMenu />
          </Box>
        </Toolbar>
      </AppBar>
      <MobileMenu />
    </>
  );
};

export default AlumniNavbar;