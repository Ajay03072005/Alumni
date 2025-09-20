import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Button,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead
} from '@mui/material';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  Assessment,
  TrendingUp,
  TrendingDown,
  People,
  Event,
  Work,
  Download,
  Refresh
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const Analytics = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30days');
  const [chartType, setChartType] = useState('bar');
  const [analyticsData, setAnalyticsData] = useState({
    overview: {
      totalUsers: 0,
      activeUsers: 0,
      newRegistrations: 0,
      eventAttendance: 0,
      jobApplications: 0,
      growthRate: 0
    },
    userGrowth: [],
    usersByRole: [],
    eventStats: [],
    jobStats: [],
    engagementMetrics: [],
    geographicData: []
  });

  useEffect(() => {
    fetchAnalyticsData();
  }, [timeRange, fetchAnalyticsData]);

  const fetchAnalyticsData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/admin/analytics?timeRange=${timeRange}`);
      setAnalyticsData(response.data);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      // Mock data for development
      setAnalyticsData({
        overview: {
          totalUsers: 1247,
          activeUsers: 892,
          newRegistrations: 156,
          eventAttendance: 2340,
          jobApplications: 445,
          growthRate: 12.5
        },
        userGrowth: [
          { month: 'Jan', students: 45, alumni: 23, total: 68 },
          { month: 'Feb', students: 52, alumni: 28, total: 80 },
          { month: 'Mar', students: 61, alumni: 31, total: 92 },
          { month: 'Apr', students: 58, alumni: 35, total: 93 },
          { month: 'May', students: 67, alumni: 42, total: 109 },
          { month: 'Jun', students: 73, alumni: 38, total: 111 },
          { month: 'Jul', students: 79, alumni: 45, total: 124 },
          { month: 'Aug', students: 84, alumni: 48, total: 132 },
          { month: 'Sep', students: 91, alumni: 52, total: 143 }
        ],
        usersByRole: [
          { name: 'Students', value: 856, color: '#8884d8' },
          { name: 'Alumni', value: 391, color: '#82ca9d' },
          { name: 'Admins', value: 12, color: '#ffc658' }
        ],
        eventStats: [
          { category: 'Career Fairs', count: 15, attendance: 892 },
          { category: 'Networking', count: 23, attendance: 1240 },
          { category: 'Workshops', count: 18, attendance: 670 },
          { category: 'Reunions', count: 8, attendance: 445 },
          { category: 'Webinars', count: 31, attendance: 1850 }
        ],
        jobStats: [
          { category: 'Technology', postings: 45, applications: 234 },
          { category: 'Finance', postings: 23, applications: 145 },
          { category: 'Healthcare', postings: 18, applications: 98 },
          { category: 'Education', postings: 15, applications: 87 },
          { category: 'Consulting', postings: 12, applications: 76 }
        ],
        engagementMetrics: [
          { metric: 'Daily Active Users', current: 245, previous: 223, change: 9.9 },
          { metric: 'Event Registrations', current: 89, previous: 76, change: 17.1 },
          { metric: 'Job Applications', current: 156, previous: 142, change: 9.9 },
          { metric: 'Profile Updates', current: 67, previous: 58, change: 15.5 },
          { metric: 'Messages Sent', current: 1234, previous: 1089, change: 13.3 }
        ],
        geographicData: [
          { location: 'New York, NY', users: 234 },
          { location: 'San Francisco, CA', users: 189 },
          { location: 'Boston, MA', users: 156 },
          { location: 'Chicago, IL', users: 134 },
          { location: 'Austin, TX', users: 98 },
          { location: 'Seattle, WA', users: 87 },
          { location: 'Los Angeles, CA', users: 76 },
          { location: 'Denver, CO', users: 65 }
        ]
      });
    } finally {
      setLoading(false);
    }
  }, [timeRange]);

  const MetricCard = ({ title, value, subtitle, trend, icon, color }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="overline">
              {title}
            </Typography>
            <Typography variant="h4" component="h2" sx={{ color: color, fontWeight: 'bold' }}>
              {typeof value === 'number' ? value.toLocaleString() : value}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="textSecondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box textAlign="center">
            {icon}
            {trend && (
              <Box display="flex" alignItems="center" mt={1}>
                {trend > 0 ? (
                  <TrendingUp sx={{ color: 'success.main', mr: 0.5 }} />
                ) : (
                  <TrendingDown sx={{ color: 'error.main', mr: 0.5 }} />
                )}
                <Typography
                  variant="caption"
                  sx={{ color: trend > 0 ? 'success.main' : 'error.main' }}
                >
                  {Math.abs(trend)}%
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff7f'];

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              Analytics & Reports
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Comprehensive insights into platform usage and user engagement
            </Typography>
          </Box>
          <Box display="flex" gap={2}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Time Range</InputLabel>
              <Select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                label="Time Range"
              >
                <MenuItem value="7days">Last 7 Days</MenuItem>
                <MenuItem value="30days">Last 30 Days</MenuItem>
                <MenuItem value="90days">Last 90 Days</MenuItem>
                <MenuItem value="1year">Last Year</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              startIcon={<Download />}
            >
              Export Report
            </Button>
            <IconButton onClick={fetchAnalyticsData}>
              <Refresh />
            </IconButton>
          </Box>
        </Box>

        {/* Overview Metrics */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={2}>
            <MetricCard
              title="Total Users"
              value={analyticsData.overview.totalUsers}
              icon={<People sx={{ fontSize: 40, color: 'primary.main' }} />}
              color="primary.main"
              trend={analyticsData.overview.growthRate}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <MetricCard
              title="Active Users"
              value={analyticsData.overview.activeUsers}
              icon={<TrendingUp sx={{ fontSize: 40, color: 'success.main' }} />}
              color="success.main"
              trend={8.2}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <MetricCard
              title="New Registrations"
              value={analyticsData.overview.newRegistrations}
              subtitle="This month"
              icon={<People sx={{ fontSize: 40, color: 'info.main' }} />}
              color="info.main"
              trend={15.3}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <MetricCard
              title="Event Attendance"
              value={analyticsData.overview.eventAttendance}
              icon={<Event sx={{ fontSize: 40, color: 'secondary.main' }} />}
              color="secondary.main"
              trend={22.1}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <MetricCard
              title="Job Applications"
              value={analyticsData.overview.jobApplications}
              icon={<Work sx={{ fontSize: 40, color: 'warning.main' }} />}
              color="warning.main"
              trend={-3.2}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <MetricCard
              title="Growth Rate"
              value={`${analyticsData.overview.growthRate}%`}
              subtitle="vs last period"
              icon={<Assessment sx={{ fontSize: 40, color: 'success.main' }} />}
              color="success.main"
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* User Growth Chart */}
          <Grid item xs={12} lg={8}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">User Growth Trend</Typography>
                <FormControl size="small">
                  <Select
                    value={chartType}
                    onChange={(e) => setChartType(e.target.value)}
                  >
                    <MenuItem value="bar">Bar Chart</MenuItem>
                    <MenuItem value="line">Line Chart</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <ResponsiveContainer width="100%" height={300}>
                {chartType === 'bar' ? (
                  <BarChart data={analyticsData.userGrowth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="students" fill="#8884d8" />
                    <Bar dataKey="alumni" fill="#82ca9d" />
                  </BarChart>
                ) : (
                  <LineChart data={analyticsData.userGrowth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="students" stroke="#8884d8" />
                    <Line type="monotone" dataKey="alumni" stroke="#82ca9d" />
                    <Line type="monotone" dataKey="total" stroke="#ffc658" />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* User Distribution */}
          <Grid item xs={12} lg={4}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Typography variant="h6" gutterBottom>User Distribution</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={analyticsData.usersByRole}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {analyticsData.usersByRole.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Event Statistics */}
          <Grid item xs={12} lg={6}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Typography variant="h6" gutterBottom>Event Statistics</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData.eventStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#8884d8" name="Events" />
                  <Bar dataKey="attendance" fill="#82ca9d" name="Attendance" />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Job Market Analysis */}
          <Grid item xs={12} lg={6}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Typography variant="h6" gutterBottom>Job Market Analysis</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData.jobStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="postings" fill="#ffc658" name="Job Postings" />
                  <Bar dataKey="applications" fill="#ff7300" name="Applications" />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Engagement Metrics */}
          <Grid item xs={12} lg={6}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Typography variant="h6" gutterBottom>Engagement Metrics</Typography>
              <Box sx={{ maxHeight: 320, overflow: 'auto' }}>
                {analyticsData.engagementMetrics.map((metric, index) => (
                  <Box key={index} sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body1" fontWeight="medium">
                        {metric.metric}
                      </Typography>
                      <Box display="flex" alignItems="center">
                        <Typography variant="h6" sx={{ mr: 1 }}>
                          {metric.current.toLocaleString()}
                        </Typography>
                        <Box display="flex" alignItems="center">
                          {metric.change > 0 ? (
                            <TrendingUp sx={{ color: 'success.main', fontSize: 16 }} />
                          ) : (
                            <TrendingDown sx={{ color: 'error.main', fontSize: 16 }} />
                          )}
                          <Typography
                            variant="caption"
                            sx={{ color: metric.change > 0 ? 'success.main' : 'error.main', ml: 0.5 }}
                          >
                            {Math.abs(metric.change)}%
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      Previous: {metric.previous.toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>

          {/* Geographic Distribution */}
          <Grid item xs={12} lg={6}>
            <Paper sx={{ p: 3, height: 400 }}>
              <Typography variant="h6" gutterBottom>Geographic Distribution</Typography>
              <Box sx={{ maxHeight: 320, overflow: 'auto' }}>
                {analyticsData.geographicData.map((location, index) => (
                  <Box key={index} sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body1">
                        {location.location}
                      </Typography>
                      <Typography variant="h6" color="primary.main">
                        {location.users.toLocaleString()}
                      </Typography>
                    </Box>
                    <Box sx={{ width: '100%', bgcolor: 'grey.200', borderRadius: 1, mt: 1 }}>
                      <Box
                        sx={{
                          width: `${(location.users / Math.max(...analyticsData.geographicData.map(l => l.users))) * 100}%`,
                          bgcolor: 'primary.main',
                          height: 4,
                          borderRadius: 1
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
  );
};

export default Analytics;