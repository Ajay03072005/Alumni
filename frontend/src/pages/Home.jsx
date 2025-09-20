import React from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Chip,
  Paper
} from '@mui/material';
import { Link } from 'react-router-dom';
import { People, Event, Work, School, TrendingUp, Celebration } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: <People />,
      title: 'Alumni Directory',
      description: 'Connect with fellow alumni from your graduating class and beyond.',
      link: '/alumni',
      color: '#1976d2'
    },
    {
      icon: <Event />,
      title: 'Events & Reunions',
      description: 'Stay updated on upcoming events, reunions, and networking opportunities.',
      link: '/events',
      color: '#388e3c'
    },
    {
      icon: <Work />,
      title: 'Career Services',
      description: 'Explore job opportunities and career advancement within our network.',
      link: '/jobs',
      color: '#f57c00'
    }
  ];

  const stats = [
    { label: 'Alumni Members', value: '15,000+', icon: <People /> },
    { label: 'Active Events', value: '50+', icon: <Event /> },
    { label: 'Job Postings', value: '200+', icon: <Work /> },
    { label: 'Success Stories', value: '500+', icon: <TrendingUp /> }
  ];

  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 2,
          color: 'white',
          mb: 6
        }}
      >
        <School sx={{ fontSize: 60, mb: 2 }} />
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          Welcome to Alumni Association
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
          Connecting graduates, fostering relationships, building futures
        </Typography>
        {!isAuthenticated ? (
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/register"
              sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
            >
              Join Our Community
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/login"
              sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'grey.300' } }}
            >
              Sign In
            </Button>
          </Box>
        ) : (
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Welcome back, {user?.name}! 
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/profile"
              sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
            >
              View Your Profile
            </Button>
          </Box>
        )}
      </Box>

      {/* Statistics Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom>
          Our Community Impact
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  textAlign: 'center',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' }
                }}
              >
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {stat.icon}
                </Box>
                <Typography variant="h4" fontWeight="bold" color="primary">
                  {stat.value}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Features Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom>
          Discover What We Offer
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 4
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      mb: 2,
                      color: feature.color
                    }}
                  >
                    {feature.icon}
                    <Typography variant="h5" component="h3" sx={{ ml: 1, fontWeight: 'bold' }}>
                      {feature.title}
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="large"
                    component={Link}
                    to={feature.link}
                    sx={{ color: feature.color }}
                  >
                    Learn More
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Recent Updates Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom>
          Latest News & Updates
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Celebration sx={{ color: 'success.main', mr: 1 }} />
                  <Chip label="Event" color="success" size="small" />
                </Box>
                <Typography variant="h6" gutterBottom>
                  Annual Alumni Reunion 2025
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Join us for our biggest reunion yet! Registration is now open for the 2025 Alumni Reunion happening this summer.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" component={Link} to="/events">
                  Register Now
                </Button>
              </CardActions>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Work sx={{ color: 'primary.main', mr: 1 }} />
                  <Chip label="Careers" color="primary" size="small" />
                </Box>
                <Typography variant="h6" gutterBottom>
                  New Mentorship Program Launch
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Connect with experienced alumni mentors to accelerate your career growth and professional development.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" component={Link} to="/jobs">
                  Learn More
                </Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Call to Action */}
      {!isAuthenticated && (
        <Box
          sx={{
            textAlign: 'center',
            py: 6,
            bgcolor: 'grey.50',
            borderRadius: 2,
            mb: 4
          }}
        >
          <Typography variant="h4" gutterBottom>
            Ready to Connect?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Join thousands of alumni who are already part of our thriving community.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
          >
            Get Started Today
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Home;