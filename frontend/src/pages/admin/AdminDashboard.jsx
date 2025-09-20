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
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Badge,
  Alert,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination
} from '@mui/material';
import {
  Dashboard,
  People,
  Event,
  Work,
  Assessment,
  Settings,
  Security,
  Notifications,
  TrendingUp,
  TrendingDown,
  Warning,
  CheckCircle,
  Schedule,
  Visibility,
  Edit,
  Delete,
  MoreVert,
  School,
  Business,
  Message
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalUsers: 0,
      totalStudents: 0,
      totalAlumni: 0,
      totalEvents: 0,
      totalJobs: 0,
      activeUsers: 0,
      pendingApprovals: 0,
      systemHealth: 'Good'
    },
    recentActivity: [],
    pendingItems: [],
    systemAlerts: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Mock data for development
      setDashboardData({
        stats: {
          totalUsers: 1247,
          totalStudents: 856,
          totalAlumni: 391,
          totalEvents: 156,
          totalJobs: 89,
          activeUsers: 432,
          pendingApprovals: 23,
          systemHealth: 'Good'
        },
        recentActivity: [
          { id: 1, type: 'user_registration', description: 'New student John Doe registered', timestamp: '2025-09-20T10:30:00Z', severity: 'info' },
          { id: 2, type: 'event_created', description: 'Alumni networking event created by Jane Smith', timestamp: '2025-09-20T09:15:00Z', severity: 'success' },
          { id: 3, type: 'job_posted', description: 'Software Engineer position posted by TechCorp', timestamp: '2025-09-20T08:45:00Z', severity: 'info' },
          { id: 4, type: 'content_flagged', description: 'User profile content flagged for review', timestamp: '2025-09-20T08:20:00Z', severity: 'warning' },
          { id: 5, type: 'system_update', description: 'Database backup completed successfully', timestamp: '2025-09-20T07:00:00Z', severity: 'success' }
        ],
        pendingItems: [
          { id: 1, type: 'event_approval', title: 'Career Fair 2025', requester: 'Alumni Committee', date: '2025-09-18', priority: 'High' },
          { id: 2, type: 'user_verification', title: 'Alumni Profile: Michael Johnson', requester: 'Michael Johnson', date: '2025-09-19', priority: 'Medium' },
          { id: 3, type: 'content_review', title: 'Job Posting: Senior Developer', requester: 'InnovateTech', date: '2025-09-19', priority: 'Low' },
          { id: 4, type: 'report_review', title: 'Inappropriate Content Report', requester: 'Sarah Wilson', date: '2025-09-17', priority: 'High' }
        ],
        systemAlerts: [
          { id: 1, type: 'info', message: 'System maintenance scheduled for this weekend', timestamp: '2025-09-20T06:00:00Z' },
          { id: 2, type: 'warning', message: 'Database storage at 85% capacity', timestamp: '2025-09-19T14:30:00Z' },
          { id: 3, type: 'success', message: 'Security patch applied successfully', timestamp: '2025-09-19T12:00:00Z' }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color, subtitle, trend }) => (
    <Card sx={{ height: '100%', position: 'relative' }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="overline">
              {title}
            </Typography>
            <Typography variant="h4" component="h2" sx={{ color: color, fontWeight: 'bold' }}>
              {value.toLocaleString()}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="textSecondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
            {icon}
          </Avatar>
        </Box>
        {trend && (
          <Box display="flex" alignItems="center" mt={2}>
            {trend.direction === 'up' ? (
              <TrendingUp sx={{ color: 'success.main', mr: 1 }} />
            ) : (
              <TrendingDown sx={{ color: 'error.main', mr: 1 }} />
            )}
            <Typography variant="caption" sx={{ color: trend.direction === 'up' ? 'success.main' : 'error.main' }}>
              {trend.value}% from last month
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  const getActivityIcon = (type) => {
    switch (type) {
      case 'user_registration': return <People />;
      case 'event_created': return <Event />;
      case 'job_posted': return <Work />;
      case 'content_flagged': return <Warning />;
      case 'system_update': return <CheckCircle />;
      default: return <Notifications />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'success': return 'success.main';
      case 'warning': return 'warning.main';
      case 'error': return 'error.main';
      default: return 'info.main';
    }
  };

  const getPriorityChip = (priority) => {
    const color = priority === 'High' ? 'error' : priority === 'Medium' ? 'warning' : 'default';
    return <Chip label={priority} size="small" color={color} />;
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>Loading Dashboard...</Typography>
        <LinearProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Welcome back, {user?.firstName || 'Admin'}. Here's what's happening on your platform today.
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Users"
            value={dashboardData.stats.totalUsers}
            icon={<People />}
            color="primary.main"
            subtitle={`${dashboardData.stats.totalStudents} Students, ${dashboardData.stats.totalAlumni} Alumni`}
            trend={{ direction: 'up', value: 12.5 }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Events"
            value={dashboardData.stats.totalEvents}
            icon={<Event />}
            color="success.main"
            subtitle="This month"
            trend={{ direction: 'up', value: 8.2 }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Job Postings"
            value={dashboardData.stats.totalJobs}
            icon={<Work />}
            color="info.main"
            subtitle="Active listings"
            trend={{ direction: 'down', value: 3.1 }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pending Approvals"
            value={dashboardData.stats.pendingApprovals}
            icon={<Schedule />}
            color="warning.main"
            subtitle="Require attention"
          />
        </Grid>
      </Grid>

      {/* System Alerts */}
      {dashboardData.systemAlerts.length > 0 && (
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>System Alerts</Typography>
              {dashboardData.systemAlerts.map((alert) => (
                <Alert 
                  key={alert.id} 
                  severity={alert.type} 
                  sx={{ mb: 1 }}
                  action={
                    <IconButton size="small">
                      <MoreVert />
                    </IconButton>
                  }
                >
                  {alert.message}
                </Alert>
              ))}
            </Paper>
          </Grid>
        </Grid>
      )}

      <Grid container spacing={3}>
        {/* Recent Activity */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" gutterBottom>Recent Activity</Typography>
            <List sx={{ maxHeight: 320, overflow: 'auto' }}>
              {dashboardData.recentActivity.map((activity, index) => (
                <React.Fragment key={activity.id}>
                  <ListItem>
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: getSeverityColor(activity.severity), width: 32, height: 32 }}>
                        {getActivityIcon(activity.type)}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={activity.description}
                      secondary={new Date(activity.timestamp).toLocaleString()}
                    />
                  </ListItem>
                  {index < dashboardData.recentActivity.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Pending Items */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" gutterBottom>Pending Approvals</Typography>
            <TableContainer sx={{ maxHeight: 320 }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Item</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dashboardData.pendingItems.map((item) => (
                    <TableRow key={item.id} hover>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {item.title}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          by {item.requester}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {getPriorityChip(item.priority)}
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption">
                          {new Date(item.date).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <IconButton size="small" color="primary">
                          <Visibility />
                        </IconButton>
                        <IconButton size="small" color="success">
                          <CheckCircle />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={3} mt={2}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Quick Actions</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Button 
                  variant="outlined" 
                  fullWidth 
                  startIcon={<People />}
                  sx={{ py: 2 }}
                >
                  Manage Users
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button 
                  variant="outlined" 
                  fullWidth 
                  startIcon={<Event />}
                  sx={{ py: 2 }}
                >
                  Review Events
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button 
                  variant="outlined" 
                  fullWidth 
                  startIcon={<Assessment />}
                  sx={{ py: 2 }}
                >
                  View Analytics
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button 
                  variant="outlined" 
                  fullWidth 
                  startIcon={<Settings />}
                  sx={{ py: 2 }}
                >
                  System Settings
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;