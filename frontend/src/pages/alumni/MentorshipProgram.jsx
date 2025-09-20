import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
  TextField,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Divider,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Rating,
  Badge,
  IconButton,
  Tooltip,
  Stepper,
  Step,
  StepLabel,
  StepContent
} from '@mui/material';
import {
  Person,
  School,
  Work,
  Schedule,
  Star,
  Message,
  VideoCall,
  Phone,
  Email,
  Add,
  Edit,
  Check,
  Close,
  ExpandMore,
  PersonAdd,
  Group,
  Assignment,
  Assessment,
  CalendarToday,
  AccessTime,
  LocationOn,
  AttachMoney,
  Psychology,
  TrendingUp,
  Quiz,
  BookmarkBorder,
  Bookmark,
  Share,
  Report,
  Verified
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const MentorshipProgram = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mentorshipRequests, setMentorshipRequests] = useState([]);
  const [activeMentorships, setActiveMentorships] = useState([]);
  const [mentorProfile, setMentorProfile] = useState(null);
  const [createMentorProfileOpen, setCreateMentorProfileOpen] = useState(false);
  const [requestDetailsOpen, setRequestDetailsOpen] = useState(false);
  const [sessionScheduleOpen, setSessionScheduleOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedMentorship, setSelectedMentorship] = useState(null);
  const [activeStep, setActiveStep] = useState(0);

  const [newMentorProfile, setNewMentorProfile] = useState({
    title: '',
    expertise: [],
    bio: '',
    experienceYears: '',
    availability: 'flexible', // flexible, weekdays, weekends, evenings
    maxMentees: 3,
    sessionTypes: [], // video, phone, email, in-person
    preferredDuration: 60, // minutes
    specializations: [],
    industries: [],
    isActive: true,
    hourlyRate: 0, // 0 for free
    sessionGoals: [],
    mentoringStyle: '',
    languages: ['English']
  });

  const [newExpertise, setNewExpertise] = useState('');
  const [newSpecialization, setNewSpecialization] = useState('');
  const [newIndustry, setNewIndustry] = useState('');
  const [newGoal, setNewGoal] = useState('');

  const profileSteps = [
    'Basic Information',
    'Expertise & Skills', 
    'Availability & Preferences',
    'Goals & Approach'
  ];

  useEffect(() => {
    fetchMentorshipData();
  }, []);

  const fetchMentorshipData = async () => {
    try {
      const [profileRes, requestsRes, mentorshipsRes] = await Promise.all([
        api.get('/alumni/mentor-profile'),
        api.get('/alumni/mentorship-requests'),
        api.get('/alumni/active-mentorships')
      ]);
      
      setMentorProfile(profileRes.data);
      setMentorshipRequests(requestsRes.data);
      setActiveMentorships(mentorshipsRes.data);
    } catch (error) {
      console.error('Error fetching mentorship data:', error);
      // Set mock data for demonstration
      setMentorProfile({
        id: 1,
        title: 'Senior Software Engineer & Tech Lead',
        expertise: ['Software Development', 'Career Guidance', 'Technical Leadership'],
        bio: 'Experienced software engineer with 8+ years in the industry. Passionate about helping students and junior developers navigate their career paths.',
        experienceYears: 8,
        availability: 'flexible',
        maxMentees: 5,
        currentMentees: 3,
        sessionTypes: ['video', 'phone', 'email'],
        preferredDuration: 60,
        specializations: ['React', 'Node.js', 'System Design', 'Career Development'],
        industries: ['Technology', 'Fintech', 'E-commerce'],
        isActive: true,
        hourlyRate: 0,
        totalSessions: 24,
        rating: 4.8,
        reviewCount: 12
      });

      setMentorshipRequests([
        {
          id: 1,
          studentName: 'Alex Johnson',
          studentEmail: 'alex.johnson@student.edu',
          studentYear: 'Junior',
          studentMajor: 'Computer Science',
          requestDate: '2025-09-20',
          status: 'pending',
          goals: ['Learn React development', 'Prepare for internships', 'Build portfolio'],
          experience: 'Beginner in web development, familiar with Python and Java',
          availability: 'Weekday evenings, weekends',
          preferredType: 'video',
          message: 'Hi! I\'m looking for guidance on transitioning to web development and preparing for software engineering internships.',
          expectedDuration: '3-6 months'
        },
        {
          id: 2,
          studentName: 'Sarah Chen',
          studentEmail: 'sarah.chen@student.edu',
          studentYear: 'Senior',
          studentMajor: 'Information Systems',
          requestDate: '2025-09-18',
          status: 'pending',
          goals: ['Career transition guidance', 'Interview preparation', 'Networking advice'],
          experience: 'Some internship experience, looking to transition to product management',
          availability: 'Flexible',
          preferredType: 'video',
          message: 'I\'m interested in transitioning from technical roles to product management. Would love your insights!',
          expectedDuration: '2-3 months'
        }
      ]);

      setActiveMentorships([
        {
          id: 1,
          menteeName: 'Michael Davis',
          menteeEmail: 'michael.davis@student.edu',
          menteeYear: 'Sophomore',
          menteeMajor: 'Computer Science',
          startDate: '2025-08-15',
          sessionCount: 6,
          nextSession: '2025-09-25T15:00:00',
          goals: ['Learn full-stack development', 'Build personal projects'],
          progress: 75,
          status: 'active',
          notes: 'Great progress on React fundamentals. Working on first full-stack project.',
          preferredType: 'video',
          rating: 5
        },
        {
          id: 2,
          menteeName: 'Emma Wilson',
          menteeEmail: 'emma.wilson@student.edu',
          menteeYear: 'Junior',
          menteeMajor: 'Data Science',
          startDate: '2025-07-01',
          sessionCount: 12,
          nextSession: '2025-09-27T14:00:00',
          goals: ['Machine learning projects', 'Research guidance'],
          progress: 90,
          status: 'active',
          notes: 'Excellent work on ML project. Ready for advanced topics.',
          preferredType: 'video',
          rating: 5
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCreateMentorProfile = async () => {
    try {
      await api.post('/alumni/mentor-profile', newMentorProfile);
      setMentorProfile({ ...newMentorProfile, id: Date.now(), currentMentees: 0, totalSessions: 0, rating: 0, reviewCount: 0 });
      setCreateMentorProfileOpen(false);
      resetNewMentorProfile();
    } catch (error) {
      console.error('Error creating mentor profile:', error);
    }
  };

  const resetNewMentorProfile = () => {
    setNewMentorProfile({
      title: '',
      expertise: [],
      bio: '',
      experienceYears: '',
      availability: 'flexible',
      maxMentees: 3,
      sessionTypes: [],
      preferredDuration: 60,
      specializations: [],
      industries: [],
      isActive: true,
      hourlyRate: 0,
      sessionGoals: [],
      mentoringStyle: '',
      languages: ['English']
    });
    setActiveStep(0);
  };

  const handleInputChange = (field, value) => {
    setNewMentorProfile({ ...newMentorProfile, [field]: value });
  };

  const handleAddItem = (field, item, setValue) => {
    if (item.trim()) {
      setNewMentorProfile({ ...newMentorProfile, [field]: [...newMentorProfile[field], item.trim()] });
      setValue('');
    }
  };

  const handleRemoveItem = (field, itemToRemove) => {
    setNewMentorProfile({
      ...newMentorProfile,
      [field]: newMentorProfile[field].filter(item => item !== itemToRemove)
    });
  };

  const handleAcceptRequest = async (requestId) => {
    try {
      await api.post(`/alumni/mentorship-requests/${requestId}/accept`);
      const request = mentorshipRequests.find(r => r.id === requestId);
      setMentorshipRequests(mentorshipRequests.filter(r => r.id !== requestId));
      setActiveMentorships([...activeMentorships, {
        ...request,
        id: Date.now(),
        startDate: new Date().toISOString(),
        sessionCount: 0,
        progress: 0,
        status: 'active'
      }]);
    } catch (error) {
      console.error('Error accepting request:', error);
    }
  };

  const handleDeclineRequest = async (requestId) => {
    try {
      await api.post(`/alumni/mentorship-requests/${requestId}/decline`);
      setMentorshipRequests(mentorshipRequests.filter(r => r.id !== requestId));
    } catch (error) {
      console.error('Error declining request:', error);
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n.charAt(0)).join('').toUpperCase();
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending': 'warning',
      'active': 'success',
      'completed': 'info',
      'paused': 'default'
    };
    return colors[status] || 'default';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading mentorship data...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`mentorship-tabpanel-${index}`}
      aria-labelledby={`mentorship-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Mentorship Program
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              Share your experience and guide the next generation of professionals
            </Typography>
          </Box>
          {!mentorProfile && (
            <Button
              variant="contained"
              size="large"
              startIcon={<Add />}
              onClick={() => setCreateMentorProfileOpen(true)}
            >
              Become a Mentor
            </Button>
          )}
        </Box>
      </Paper>

      {/* Mentor Profile Summary */}
      {mentorProfile && (
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  badgeContent={mentorProfile.isActive ? <Check color="success" /> : <Close color="error" />}
                >
                  <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main' }}>
                    <Person sx={{ fontSize: 40 }} />
                  </Avatar>
                </Badge>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" gutterBottom>
                    {mentorProfile.title}
                    <Verified color="primary" sx={{ ml: 1, fontSize: 24 }} />
                  </Typography>
                  <Typography variant="body1" color="textSecondary" paragraph>
                    {mentorProfile.bio}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                    {mentorProfile.expertise.map((skill, index) => (
                      <Chip key={index} label={skill} color="primary" size="small" />
                    ))}
                  </Box>
                  <Box sx={{ display: 'flex', gap: 3 }}>
                    <Box>
                      <Typography variant="h6" color="primary">
                        {mentorProfile.currentMentees}/{mentorProfile.maxMentees}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Current Mentees
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="h6" color="primary">
                        {mentorProfile.totalSessions}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Total Sessions
                      </Typography>
                    </Box>
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Typography variant="h6" color="primary">
                          {mentorProfile.rating}
                        </Typography>
                        <Rating value={mentorProfile.rating} readOnly size="small" />
                      </Box>
                      <Typography variant="caption" color="textSecondary">
                        ({mentorProfile.reviewCount} reviews)
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'right' }}>
                <Button variant="outlined" startIcon={<Edit />} sx={{ mb: 1, mr: 1 }}>
                  Edit Profile
                </Button>
                <Button 
                  variant={mentorProfile.isActive ? "outlined" : "contained"}
                  color={mentorProfile.isActive ? "error" : "success"}
                  startIcon={mentorProfile.isActive ? <Close /> : <Check />}
                >
                  {mentorProfile.isActive ? 'Pause Mentoring' : 'Resume Mentoring'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      )}

      {/* Statistics Cards */}
      {mentorProfile && (
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent sx={{ textAlign: 'center' }}>
                <PersonAdd color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" color="primary">
                  {mentorshipRequests.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Pending Requests
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Group color="secondary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" color="secondary">
                  {activeMentorships.length}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Active Mentorships
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Assignment color="info.main" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" color="info.main">
                  {mentorProfile.totalSessions}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Sessions Completed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Star color="warning.main" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" color="warning.main">
                  {mentorProfile.rating}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Average Rating
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Tabs */}
      {mentorProfile ? (
        <Paper elevation={2}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
          >
            <Tab label={`Requests (${mentorshipRequests.length})`} />
            <Tab label={`Active Mentorships (${activeMentorships.length})`} />
            <Tab label="Resources & Goals" />
            <Tab label="Analytics" />
          </Tabs>

          {/* Mentorship Requests Tab */}
          <TabPanel value={tabValue} index={0}>
            {mentorshipRequests.length === 0 ? (
              <Alert severity="info">
                No pending mentorship requests. Students will be able to request mentorship once they find your profile!
              </Alert>
            ) : (
              <Grid container spacing={3}>
                {mentorshipRequests.map((request) => (
                  <Grid item xs={12} key={request.id}>
                    <Card elevation={1}>
                      <CardContent>
                        <Grid container spacing={3} alignItems="center">
                          <Grid item xs={12} md={8}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                              <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                {getInitials(request.studentName)}
                              </Avatar>
                              <Box sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" gutterBottom>
                                  {request.studentName}
                                </Typography>
                                <Typography variant="body2" color="textSecondary" gutterBottom>
                                  {request.studentYear} • {request.studentMajor}
                                </Typography>
                                <Typography variant="body1" paragraph>
                                  {request.message}
                                </Typography>
                                
                                <Box sx={{ mb: 2 }}>
                                  <Typography variant="subtitle2" gutterBottom>Goals:</Typography>
                                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                                    {request.goals.map((goal, index) => (
                                      <Chip key={index} label={goal} size="small" variant="outlined" />
                                    ))}
                                  </Box>
                                </Box>

                                <Typography variant="body2" color="textSecondary">
                                  Requested: {new Date(request.requestDate).toLocaleDateString()}
                                </Typography>
                              </Box>
                            </Box>
                          </Grid>
                          
                          <Grid item xs={12} md={4}>
                            <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                              <Chip 
                                label={request.status} 
                                color={getStatusColor(request.status)} 
                                sx={{ mb: 2 }}
                              />
                              <Box sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'flex-start', md: 'flex-end' }, flexWrap: 'wrap' }}>
                                <Button
                                  size="small"
                                  onClick={() => {
                                    setSelectedRequest(request);
                                    setRequestDetailsOpen(true);
                                  }}
                                >
                                  View Details
                                </Button>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  color="error"
                                  onClick={() => handleDeclineRequest(request.id)}
                                >
                                  Decline
                                </Button>
                                <Button
                                  size="small"
                                  variant="contained"
                                  onClick={() => handleAcceptRequest(request.id)}
                                >
                                  Accept
                                </Button>
                              </Box>
                            </Box>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </TabPanel>

          {/* Active Mentorships Tab */}
          <TabPanel value={tabValue} index={1}>
            {activeMentorships.length === 0 ? (
              <Alert severity="info">
                No active mentorships yet. Accept some requests to start mentoring!
              </Alert>
            ) : (
              <Grid container spacing={3}>
                {activeMentorships.map((mentorship) => (
                  <Grid item xs={12} key={mentorship.id}>
                    <Card elevation={1}>
                      <CardContent>
                        <Grid container spacing={3} alignItems="center">
                          <Grid item xs={12} md={8}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                              <Avatar sx={{ bgcolor: 'success.main' }}>
                                {getInitials(mentorship.menteeName)}
                              </Avatar>
                              <Box sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" gutterBottom>
                                  {mentorship.menteeName}
                                </Typography>
                                <Typography variant="body2" color="textSecondary" gutterBottom>
                                  {mentorship.menteeYear} • {mentorship.menteeMajor}
                                </Typography>
                                
                                <Box sx={{ mb: 2 }}>
                                  <Typography variant="subtitle2" gutterBottom>Progress: {mentorship.progress}%</Typography>
                                  <LinearProgress 
                                    variant="determinate" 
                                    value={mentorship.progress} 
                                    sx={{ height: 8, borderRadius: 4 }}
                                  />
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                  <Typography variant="subtitle2" gutterBottom>Goals:</Typography>
                                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                                    {mentorship.goals.map((goal, index) => (
                                      <Chip key={index} label={goal} size="small" color="primary" variant="outlined" />
                                    ))}
                                  </Box>
                                </Box>

                                <Typography variant="body2" color="textSecondary">
                                  Started: {new Date(mentorship.startDate).toLocaleDateString()} • 
                                  Sessions: {mentorship.sessionCount}
                                </Typography>
                                
                                {mentorship.nextSession && (
                                  <Typography variant="body2" color="primary">
                                    Next session: {new Date(mentorship.nextSession).toLocaleDateString()} at {new Date(mentorship.nextSession).toLocaleTimeString()}
                                  </Typography>
                                )}
                              </Box>
                            </Box>
                          </Grid>
                          
                          <Grid item xs={12} md={4}>
                            <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                              <Box sx={{ mb: 2 }}>
                                <Rating value={mentorship.rating} readOnly size="small" />
                                <Chip 
                                  label={mentorship.status} 
                                  color={getStatusColor(mentorship.status)} 
                                  size="small"
                                  sx={{ ml: 1 }}
                                />
                              </Box>
                              <Box sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'flex-start', md: 'flex-end' }, flexWrap: 'wrap' }}>
                                <Button size="small" startIcon={<Message />}>
                                  Message
                                </Button>
                                <Button size="small" startIcon={<VideoCall />}>
                                  Video Call
                                </Button>
                                <Button 
                                  size="small" 
                                  startIcon={<CalendarToday />}
                                  onClick={() => {
                                    setSelectedMentorship(mentorship);
                                    setSessionScheduleOpen(true);
                                  }}
                                >
                                  Schedule
                                </Button>
                              </Box>
                            </Box>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </TabPanel>

          {/* Resources & Goals Tab */}
          <TabPanel value={tabValue} index={2}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Mentoring Resources
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText 
                        primary="Goal Setting Framework"
                        secondary="Help mentees set SMART goals"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Career Development Guide"
                        secondary="Resources for career planning"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Technical Skills Assessment"
                        secondary="Evaluate and track skill development"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Interview Preparation Kit"
                        secondary="Mock interview questions and tips"
                      />
                    </ListItem>
                  </List>
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Session Templates
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText 
                        primary="First Meeting Template"
                        secondary="Getting to know your mentee"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Progress Review"
                        secondary="Regular check-in structure"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Skill Development Session"
                        secondary="Technical or soft skill focus"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="Career Guidance"
                        secondary="Industry insights and advice"
                      />
                    </ListItem>
                  </List>
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Analytics Tab */}
          <TabPanel value={tabValue} index={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Mentorship Impact
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="textSecondary">Average Session Rating</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h4" color="primary">4.8</Typography>
                      <Rating value={4.8} readOnly />
                    </Box>
                  </Box>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="textSecondary">Total Mentees Helped</Typography>
                    <Typography variant="h4" color="secondary">15</Typography>
                  </Box>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="textSecondary">Success Rate</Typography>
                    <Typography variant="h4" color="success.main">87%</Typography>
                  </Box>
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Recent Feedback
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText 
                        primary="Michael D."
                        secondary="Excellent guidance on React development. Very patient and knowledgeable!"
                      />
                      <ListItemSecondaryAction>
                        <Rating value={5} readOnly size="small" />
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                    <ListItem>
                      <ListItemText 
                        primary="Emma W."
                        secondary="Great mentor! Helped me land my dream internship."
                      />
                      <ListItemSecondaryAction>
                        <Rating value={5} readOnly size="small" />
                      </ListItemSecondaryAction>
                    </ListItem>
                  </List>
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>
        </Paper>
      ) : (
        <Alert severity="info" sx={{ mt: 2 }}>
          Create your mentor profile to start helping students and sharing your expertise!
        </Alert>
      )}

      {/* Create Mentor Profile Dialog */}
      <Dialog open={createMentorProfileOpen} onClose={() => setCreateMentorProfileOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create Mentor Profile</DialogTitle>
        <DialogContent>
          <Stepper activeStep={activeStep} orientation="vertical">
            {profileSteps.map((label, index) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
                <StepContent>
                  {/* Step content would go here - truncated for brevity */}
                  <Box sx={{ mb: 2 }}>
                    {index === 0 && (
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Professional Title"
                            value={newMentorProfile.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            margin="normal"
                            placeholder="e.g., Senior Software Engineer at Google"
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            multiline
                            rows={4}
                            label="Bio"
                            value={newMentorProfile.bio}
                            onChange={(e) => handleInputChange('bio', e.target.value)}
                            margin="normal"
                            placeholder="Tell students about your background and what you can help with..."
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            type="number"
                            label="Years of Experience"
                            value={newMentorProfile.experienceYears}
                            onChange={(e) => handleInputChange('experienceYears', e.target.value)}
                            margin="normal"
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            type="number"
                            label="Max Mentees"
                            value={newMentorProfile.maxMentees}
                            onChange={(e) => handleInputChange('maxMentees', e.target.value)}
                            margin="normal"
                          />
                        </Grid>
                      </Grid>
                    )}
                  </Box>
                  <Box>
                    <Button
                      disabled={activeStep === 0}
                      onClick={() => setActiveStep(activeStep - 1)}
                      sx={{ mt: 1, mr: 1 }}
                    >
                      Back
                    </Button>
                    <Button
                      variant="contained"
                      onClick={() => {
                        if (activeStep === profileSteps.length - 1) {
                          handleCreateMentorProfile();
                        } else {
                          setActiveStep(activeStep + 1);
                        }
                      }}
                      sx={{ mt: 1, mr: 1 }}
                    >
                      {activeStep === profileSteps.length - 1 ? 'Create Profile' : 'Continue'}
                    </Button>
                  </Box>
                </StepContent>
              </Step>
            ))}
          </Stepper>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateMentorProfileOpen(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>

      {/* Request Details Dialog */}
      <Dialog open={requestDetailsOpen} onClose={() => setRequestDetailsOpen(false)} maxWidth="sm" fullWidth>
        {selectedRequest && (
          <>
            <DialogTitle>Mentorship Request Details</DialogTitle>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="h6">{selectedRequest.studentName}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {selectedRequest.studentYear} • {selectedRequest.studentMajor}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2">Message:</Typography>
                  <Typography variant="body2">{selectedRequest.message}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2">Experience Level:</Typography>
                  <Typography variant="body2">{selectedRequest.experience}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2">Availability:</Typography>
                  <Typography variant="body2">{selectedRequest.availability}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2">Expected Duration:</Typography>
                  <Typography variant="body2">{selectedRequest.expectedDuration}</Typography>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setRequestDetailsOpen(false)}>Close</Button>
              <Button color="error" onClick={() => handleDeclineRequest(selectedRequest.id)}>
                Decline
              </Button>
              <Button variant="contained" onClick={() => handleAcceptRequest(selectedRequest.id)}>
                Accept Request
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Session Schedule Dialog */}
      <Dialog open={sessionScheduleOpen} onClose={() => setSessionScheduleOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Schedule Session</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            This feature would integrate with calendar systems to schedule mentorship sessions.
          </Alert>
          <Typography variant="body1">
            Schedule your next session with {selectedMentorship?.menteeName}.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSessionScheduleOpen(false)}>Cancel</Button>
          <Button variant="contained">Schedule Session</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MentorshipProgram;