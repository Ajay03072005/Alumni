import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Chip,
  LinearProgress,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Badge
} from '@mui/material';
import {
  School,
  Work,
  Event,
  Message,
  TrendingUp,
  Assignment,
  Group,
  Notifications,
  BookmarkBorder,
  Star,
  Timeline
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    academicInfo: {},
    upcomingEvents: [],
    jobRecommendations: [],
    mentorshipOpportunities: [],
    recentActivity: [],
    notifications: [],
    progress: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/students/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading your dashboard...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Welcome Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Avatar
              sx={{ width: 80, height: 80, bgcolor: 'rgba(255,255,255,0.2)' }}
              src={user?.profilePicture}
            >
              {user?.firstName?.[0]}
            </Avatar>
          </Grid>
          <Grid item xs>
            <Typography variant="h4" gutterBottom>
              Welcome back, {user?.firstName}!
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              {user?.email} • Student ID: {user?.studentId || 'ST001'}
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Chip
                icon={<School />}
                label={user?.department || 'Computer Science'}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mr: 1 }}
              />
              <Chip
                icon={<Timeline />}
                label={`Year ${user?.year || '3'}`}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
              />
            </Box>
          </Grid>
          <Grid item>
            <Badge badgeContent={dashboardData.notifications?.length || 0} color="error">
              <IconButton sx={{ color: 'white' }}>
                <Notifications fontSize="large" />
              </IconButton>
            </Badge>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {/* Academic Progress */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <School color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Academic Progress</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Current Semester Progress
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={dashboardData.progress?.semester || 75} 
                  sx={{ height: 8, borderRadius: 4 }}
                />
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {dashboardData.progress?.semester || 75}% Complete
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Overall Degree Progress
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={dashboardData.progress?.degree || 60} 
                  sx={{ height: 8, borderRadius: 4 }}
                  color="secondary"
                />
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {dashboardData.progress?.degree || 60}% Complete
                </Typography>
              </Box>
              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={6}>
                  <Typography variant="h4" color="primary">
                    {dashboardData.academicInfo?.gpa || '3.75'}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Current GPA
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="h4" color="secondary">
                    {dashboardData.academicInfo?.credits || '120'}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Credits Earned
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
            <CardActions>
              <Button size="small" startIcon={<Assignment />}>
                View Transcript
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Work />}
                    sx={{ mb: 1, py: 1.5 }}
                  >
                    Job Search
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Event />}
                    sx={{ mb: 1, py: 1.5 }}
                  >
                    Events
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Group />}
                    sx={{ mb: 1, py: 1.5 }}
                  >
                    Alumni Network
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Message />}
                    sx={{ mb: 1, py: 1.5 }}
                  >
                    Messages
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Star />}
                    sx={{ py: 1.5 }}
                  >
                    Mentorship
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<BookmarkBorder />}
                    sx={{ py: 1.5 }}
                  >
                    Resources
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Event color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Upcoming Events</Typography>
                </Box>
                <Button size="small">View All</Button>
              </Box>
              <List dense>
                {(dashboardData.upcomingEvents?.length > 0 ? dashboardData.upcomingEvents : [
                  { id: 1, title: 'Career Fair 2025', date: '2025-09-25', type: 'Career' },
                  { id: 2, title: 'Alumni Networking Night', date: '2025-09-30', type: 'Networking' },
                  { id: 3, title: 'Tech Workshop: React Advanced', date: '2025-10-05', type: 'Workshop' }
                ]).slice(0, 3).map((event) => (
                  <ListItem key={event.id} divider>
                    <ListItemIcon>
                      <Event color="action" />
                    </ListItemIcon>
                    <ListItemText
                      primary={event.title}
                      secondary={new Date(event.date).toLocaleDateString()}
                    />
                    <Chip size="small" label={event.type} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Job Recommendations */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Work color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Job Recommendations</Typography>
                </Box>
                <Button size="small">View All</Button>
              </Box>
              <List dense>
                {(dashboardData.jobRecommendations?.length > 0 ? dashboardData.jobRecommendations : [
                  { id: 1, title: 'Software Engineer Intern', company: 'TechCorp', type: 'Internship' },
                  { id: 2, title: 'Frontend Developer', company: 'StartupXYZ', type: 'Full-time' },
                  { id: 3, title: 'Data Analyst', company: 'DataCo', type: 'Part-time' }
                ]).slice(0, 3).map((job) => (
                  <ListItem key={job.id} divider>
                    <ListItemIcon>
                      <Work color="action" />
                    </ListItemIcon>
                    <ListItemText
                      primary={job.title}
                      secondary={job.company}
                    />
                    <Chip size="small" label={job.type} color="primary" />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <List>
                {(dashboardData.recentActivity?.length > 0 ? dashboardData.recentActivity : [
                  { id: 1, action: 'Applied to Software Engineer position at TechCorp', time: '2 hours ago' },
                  { id: 2, action: 'Registered for Career Fair 2025', time: '1 day ago' },
                  { id: 3, action: 'Connected with John Doe (Alumni)', time: '3 days ago' },
                  { id: 4, action: 'Completed React Workshop', time: '1 week ago' }
                ]).map((activity, index) => (
                  <React.Fragment key={activity.id}>
                    <ListItem>
                      <ListItemIcon>
                        <TrendingUp color="primary" />
                      </ListItemIcon>
                      <ListItemText
                        primary={activity.action}
                        secondary={activity.time}
                      />
                    </ListItem>
                    {index < dashboardData.recentActivity?.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default StudentDashboard;