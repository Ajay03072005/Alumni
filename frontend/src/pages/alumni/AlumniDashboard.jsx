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
  Badge,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';
import {
  Business,
  Event,
  Work,
  Message,
  TrendingUp,
  People,
  Star,
  Add,
  Visibility,
  Edit,
  Share,
  Notifications,
  School,
  LocationOn,
  Email,
  Phone,
  LinkedIn,
  Language
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AlumniDashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState({
    profile: {},
    networkStats: {},
    hostedEvents: [],
    jobPostings: [],
    menteeRequests: [],
    recentActivity: [],
    notifications: []
  });
  const [loading, setLoading] = useState(true);
  const [quickPostDialogOpen, setQuickPostDialogOpen] = useState(false);
  const [postType, setPostType] = useState('');
  const [postContent, setPostContent] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/alumni/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set mock data for demonstration
      setDashboardData({
        profile: {
          completionRate: 85,
          profileViews: 127,
          connectionRequests: 8,
          mentorshipRequests: 3
        },
        networkStats: {
          totalConnections: 156,
          studentsConnected: 23,
          alumniConnected: 133,
          mentees: 5,
          responseRate: 92
        },
        hostedEvents: [
          { id: 1, title: 'Tech Career Workshop', date: '2025-10-15', attendees: 45, status: 'Upcoming' },
          { id: 2, title: 'Alumni Networking Mixer', date: '2025-10-22', attendees: 78, status: 'Upcoming' }
        ],
        jobPostings: [
          { id: 1, title: 'Senior Developer', company: 'TechCorp', applications: 24, status: 'Active' },
          { id: 2, title: 'Product Manager', company: 'StartupXYZ', applications: 18, status: 'Active' }
        ],
        menteeRequests: [
          { id: 1, name: 'Alex Johnson', major: 'Computer Science', year: '3rd Year', message: 'Interested in software engineering career path' },
          { id: 2, name: 'Sarah Davis', major: 'Business', year: '2nd Year', message: 'Looking for guidance in product management' },
          { id: 3, name: 'Mike Wilson', major: 'Computer Science', year: '4th Year', message: 'Seeking advice on startup opportunities' }
        ],
        recentActivity: [
          { id: 1, action: 'Connected with John Smith (Student)', time: '2 hours ago', type: 'connection' },
          { id: 2, action: 'Posted new job: Senior Developer at TechCorp', time: '1 day ago', type: 'job' },
          { id: 3, action: 'Hosted event: Tech Career Workshop', time: '3 days ago', type: 'event' },
          { id: 4, action: 'Mentorship session with Emily Chen', time: '1 week ago', type: 'mentorship' }
        ],
        notifications: [
          { id: 1, message: '3 new mentorship requests', type: 'mentorship', time: '1 hour ago' },
          { id: 2, message: 'Your event "Tech Workshop" has 45 registrations', type: 'event', time: '2 hours ago' },
          { id: 3, message: '5 new applications for Senior Developer position', type: 'job', time: '4 hours ago' }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPost = async () => {
    try {
      await api.post('/alumni/quick-post', {
        type: postType,
        content: postContent
      });
      setQuickPostDialogOpen(false);
      setPostContent('');
      setPostType('');
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error creating post:', error);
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
              {user?.currentPosition || 'Senior Software Engineer'} at {user?.company || 'TechCorp'}
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Chip
                icon={<Business />}
                label={user?.industry || 'Technology'}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mr: 1 }}
              />
              <Chip
                icon={<LocationOn />}
                label={user?.location || 'San Francisco, CA'}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mr: 1 }}
              />
              <Chip
                icon={<School />}
                label={`Class of ${user?.graduationYear || '2018'}`}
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
        {/* Profile Stats */}
        <Grid item xs={12} md={8}>
          <Card elevation={2} sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Profile Overview
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="primary">
                      {dashboardData.profile?.completionRate || 85}%
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Profile Complete
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={dashboardData.profile?.completionRate || 85} 
                      sx={{ mt: 1 }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="secondary">
                      {dashboardData.profile?.profileViews || 127}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Profile Views
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="info.main">
                      {dashboardData.networkStats?.totalConnections || 156}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Connections
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="success.main">
                      {dashboardData.networkStats?.mentees || 5}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Active Mentees
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
            <CardActions>
              <Button size="small" startIcon={<Edit />}>
                Edit Profile
              </Button>
              <Button size="small" startIcon={<Share />}>
                Share Profile
              </Button>
            </CardActions>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={4}>
          <Card elevation={2} sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Work />}
                    sx={{ mb: 1, py: 1.5 }}
                    onClick={() => {
                      setPostType('job');
                      setQuickPostDialogOpen(true);
                    }}
                  >
                    Post Job
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Event />}
                    sx={{ mb: 1, py: 1.5 }}
                    onClick={() => {
                      setPostType('event');
                      setQuickPostDialogOpen(true);
                    }}
                  >
                    Host Event
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<People />}
                    sx={{ mb: 1, py: 1.5 }}
                  >
                    Find Alumni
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
                    startIcon={<TrendingUp />}
                    sx={{ py: 1.5 }}
                  >
                    Analytics
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Mentorship Requests */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Star color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Mentorship Requests</Typography>
                </Box>
                <Badge badgeContent={dashboardData.menteeRequests?.length || 0} color="error">
                  <Button size="small">View All</Button>
                </Badge>
              </Box>
              <List dense>
                {(dashboardData.menteeRequests?.length > 0 ? dashboardData.menteeRequests : []).slice(0, 3).map((request) => (
                  <ListItem key={request.id} divider>
                    <ListItemIcon>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                        {request.name[0]}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={request.name}
                      secondary={
                        <Box>
                          <Typography variant="caption" color="textSecondary">
                            {request.major} • {request.year}
                          </Typography>
                          <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                            {request.message.substring(0, 50)}...
                          </Typography>
                        </Box>
                      }
                    />
                    <Box>
                      <Button size="small" variant="contained" sx={{ mr: 0.5 }}>
                        Accept
                      </Button>
                      <Button size="small" variant="outlined">
                        Decline
                      </Button>
                    </Box>
                  </ListItem>
                ))}
              </List>
              {dashboardData.menteeRequests?.length === 0 && (
                <Alert severity="info">No new mentorship requests</Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Active Events & Jobs */}
        <Grid item xs={12} md={6}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Your Active Postings
              </Typography>
              
              {/* Events Section */}
              <Typography variant="subtitle2" color="primary" gutterBottom>
                Events ({dashboardData.hostedEvents?.length || 0})
              </Typography>
              <List dense>
                {(dashboardData.hostedEvents?.length > 0 ? dashboardData.hostedEvents : []).slice(0, 2).map((event) => (
                  <ListItem key={event.id}>
                    <ListItemIcon>
                      <Event color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={event.title}
                      secondary={`${new Date(event.date).toLocaleDateString()} • ${event.attendees} attendees`}
                    />
                    <Chip size="small" label={event.status} color="success" />
                  </ListItem>
                ))}
              </List>
              
              <Divider sx={{ my: 2 }} />
              
              {/* Jobs Section */}
              <Typography variant="subtitle2" color="secondary" gutterBottom>
                Job Postings ({dashboardData.jobPostings?.length || 0})
              </Typography>
              <List dense>
                {(dashboardData.jobPostings?.length > 0 ? dashboardData.jobPostings : []).slice(0, 2).map((job) => (
                  <ListItem key={job.id}>
                    <ListItemIcon>
                      <Work color="secondary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={job.title}
                      secondary={`${job.company} • ${job.applications} applications`}
                    />
                    <Chip size="small" label={job.status} color="info" />
                  </ListItem>
                ))}
              </List>
              
              {(dashboardData.hostedEvents?.length === 0 && dashboardData.jobPostings?.length === 0) && (
                <Alert severity="info">No active postings. Create your first event or job posting!</Alert>
              )}
            </CardContent>
            <CardActions>
              <Button size="small" startIcon={<Add />}>
                Create New
              </Button>
              <Button size="small" startIcon={<Visibility />}>
                View All
              </Button>
            </CardActions>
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
                {(dashboardData.recentActivity?.length > 0 ? dashboardData.recentActivity : []).map((activity, index) => (
                  <React.Fragment key={activity.id}>
                    <ListItem>
                      <ListItemIcon>
                        {activity.type === 'connection' && <People color="primary" />}
                        {activity.type === 'job' && <Work color="secondary" />}
                        {activity.type === 'event' && <Event color="info" />}
                        {activity.type === 'mentorship' && <Star color="warning" />}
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

      {/* Quick Post Dialog */}
      <Dialog open={quickPostDialogOpen} onClose={() => setQuickPostDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Quick {postType === 'job' ? 'Job Posting' : 'Event Creation'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={4}
            label={postType === 'job' ? 'Job Description' : 'Event Details'}
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder={postType === 'job' 
              ? 'Enter job title, company, requirements...' 
              : 'Enter event title, date, location, description...'
            }
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setQuickPostDialogOpen(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleQuickPost}
            disabled={!postContent.trim()}
          >
            {postType === 'job' ? 'Post Job' : 'Create Event'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AlumniDashboard;