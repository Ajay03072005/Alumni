import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Avatar,
  Chip,
  IconButton,
  Divider,
  LinearProgress,
  Tabs,
  Tab,
  Alert,
  Switch,
  FormControlLabel,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import {
  Add,
  Event,
  Edit,
  Delete,
  Visibility,
  Share,
  People,
  LocationOn,
  Schedule,
  CalendarToday,
  AttachMoney,
  CheckCircle,
  Cancel,
  Send,
  CloudUpload,
  QrCode,
  Analytics
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const EventHosting = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createEventDialogOpen, setCreateEventDialogOpen] = useState(false);
  const [eventDetailsDialogOpen, setEventDetailsDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    category: '',
    date: '',
    time: '',
    duration: '',
    location: '',
    locationType: 'physical', // physical, virtual, hybrid
    virtualLink: '',
    capacity: '',
    registrationDeadline: '',
    isPaid: false,
    ticketPrice: '',
    tags: [],
    requirements: [],
    agenda: [],
    image: null,
    isPublic: true,
    allowRegistration: true,
    sendReminders: true
  });

  const [newTag, setNewTag] = useState('');
  const [newRequirement, setNewRequirement] = useState('');
  const [newAgendaItem, setNewAgendaItem] = useState({ time: '', activity: '' });

  const eventSteps = ['Basic Information', 'Details & Requirements', 'Settings & Publish'];

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await api.get('/alumni/events');
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
      // Set mock data for demonstration
      setEvents([
        {
          id: 1,
          title: 'Tech Career Workshop',
          category: 'Career',
          date: '2025-10-15',
          time: '14:00',
          location: 'Tech Hub Conference Room',
          locationType: 'physical',
          capacity: 50,
          registered: 35,
          status: 'upcoming',
          description: 'Learn about the latest trends in technology careers and how to advance your career.',
          registrations: 35,
          views: 127,
          isPublic: true
        },
        {
          id: 2,
          title: 'Alumni Networking Night',
          category: 'Networking',
          date: '2025-10-22',
          time: '18:00',
          location: 'Virtual Event',
          locationType: 'virtual',
          capacity: 100,
          registered: 67,
          status: 'upcoming',
          description: 'Connect with fellow alumni and expand your professional network.',
          registrations: 67,
          views: 89,
          isPublic: true
        },
        {
          id: 3,
          title: 'Entrepreneurship Panel',
          category: 'Business',
          date: '2025-09-25',
          time: '19:00',
          location: 'Business School Auditorium',
          locationType: 'hybrid',
          capacity: 200,
          registered: 156,
          status: 'completed',
          description: 'Panel discussion with successful alumni entrepreneurs.',
          registrations: 156,
          views: 234,
          isPublic: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCreateEvent = async () => {
    try {
      await api.post('/alumni/events', newEvent);
      setEvents([...events, { ...newEvent, id: Date.now(), registered: 0, status: 'upcoming' }]);
      setCreateEventDialogOpen(false);
      resetNewEvent();
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  const resetNewEvent = () => {
    setNewEvent({
      title: '',
      description: '',
      category: '',
      date: '',
      time: '',
      duration: '',
      location: '',
      locationType: 'physical',
      virtualLink: '',
      capacity: '',
      registrationDeadline: '',
      isPaid: false,
      ticketPrice: '',
      tags: [],
      requirements: [],
      agenda: [],
      image: null,
      isPublic: true,
      allowRegistration: true,
      sendReminders: true
    });
    setActiveStep(0);
  };

  const handleInputChange = (field, value) => {
    setNewEvent({ ...newEvent, [field]: value });
  };

  const handleAddTag = () => {
    if (newTag.trim() && !newEvent.tags.includes(newTag.trim())) {
      setNewEvent({ ...newEvent, tags: [...newEvent.tags, newTag.trim()] });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setNewEvent({
      ...newEvent,
      tags: newEvent.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleAddRequirement = () => {
    if (newRequirement.trim()) {
      setNewEvent({
        ...newEvent,
        requirements: [...newEvent.requirements, newRequirement.trim()]
      });
      setNewRequirement('');
    }
  };

  const handleRemoveRequirement = (requirementToRemove) => {
    setNewEvent({
      ...newEvent,
      requirements: newEvent.requirements.filter(req => req !== requirementToRemove)
    });
  };

  const handleAddAgendaItem = () => {
    if (newAgendaItem.time && newAgendaItem.activity) {
      setNewEvent({
        ...newEvent,
        agenda: [...newEvent.agenda, { ...newAgendaItem }]
      });
      setNewAgendaItem({ time: '', activity: '' });
    }
  };

  const handleRemoveAgendaItem = (index) => {
    const updatedAgenda = newEvent.agenda.filter((_, i) => i !== index);
    setNewEvent({ ...newEvent, agenda: updatedAgenda });
  };

  const getEventStatus = (event) => {
    const eventDate = new Date(event.date);
    const today = new Date();
    
    if (eventDate < today) return 'completed';
    if (eventDate.toDateString() === today.toDateString()) return 'today';
    return 'upcoming';
  };

  const getStatusColor = (status) => {
    const colors = {
      'completed': 'success',
      'today': 'warning',
      'upcoming': 'info'
    };
    return colors[status] || 'default';
  };

  const getLocationIcon = (locationType) => {
    if (locationType === 'virtual') return '🌐';
    if (locationType === 'hybrid') return '🔄';
    return '📍';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading your events...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`event-tabpanel-${index}`}
      aria-labelledby={`event-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  const upcomingEvents = events.filter(event => getEventStatus(event) === 'upcoming');
  const completedEvents = events.filter(event => getEventStatus(event) === 'completed');

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Event Management
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              Create and manage events for students and fellow alumni
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => setCreateEventDialogOpen(true)}
          >
            Create Event
          </Button>
        </Box>
      </Paper>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Event color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="primary">
                {events.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Events
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <People color="secondary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="secondary">
                {events.reduce((sum, event) => sum + (event.registered || 0), 0)}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Attendees
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Schedule color="info.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="info.main">
                {upcomingEvents.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Upcoming Events
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle color="success.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="success.main">
                {completedEvents.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Completed Events
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper elevation={2}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
        >
          <Tab label={`All Events (${events.length})`} />
          <Tab label={`Upcoming (${upcomingEvents.length})`} />
          <Tab label={`Completed (${completedEvents.length})`} />
        </Tabs>

        {/* All Events Tab */}
        <TabPanel value={tabValue} index={0}>
          {events.length === 0 ? (
            <Alert severity="info">
              No events created yet. Start by creating your first event to engage with students and alumni!
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {events.map((event) => (
                <Grid item xs={12} md={6} lg={4} key={event.id}>
                  <Card elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" component="h3">
                          {event.title}
                        </Typography>
                        <Chip 
                          label={getEventStatus(event)} 
                          size="small" 
                          color={getStatusColor(getEventStatus(event))}
                        />
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <CalendarToday sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="textSecondary">
                          {new Date(event.date).toLocaleDateString()} at {event.time}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="textSecondary">
                          {getLocationIcon(event.locationType)} {event.location}
                        </Typography>
                      </Box>

                      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                        {event.description?.substring(0, 100)}...
                      </Typography>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <People sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2" color="textSecondary">
                            {event.registered}/{event.capacity}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="textSecondary">
                          {event.views} views
                        </Typography>
                      </Box>

                      <LinearProgress 
                        variant="determinate" 
                        value={(event.registered / event.capacity) * 100} 
                        sx={{ height: 4, borderRadius: 2 }}
                      />
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => {
                          setSelectedEvent(event);
                          setEventDetailsDialogOpen(true);
                        }}
                      >
                        Details
                      </Button>
                      <Button size="small" startIcon={<Edit />}>
                        Edit
                      </Button>
                      <Button size="small" startIcon={<Analytics />}>
                        Analytics
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>

        {/* Upcoming Events Tab */}
        <TabPanel value={tabValue} index={1}>
          {upcomingEvents.length === 0 ? (
            <Alert severity="info">
              No upcoming events. Create a new event to start engaging with your network!
            </Alert>
          ) : (
            <List>
              {upcomingEvents.map((event, index) => (
                <React.Fragment key={event.id}>
                  <ListItem>
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <Event />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={event.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {new Date(event.date).toLocaleDateString()} at {event.time}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {event.location} • {event.registered}/{event.capacity} registered
                          </Typography>
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <IconButton>
                        <Share />
                      </IconButton>
                      <IconButton>
                        <Edit />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < upcomingEvents.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>

        {/* Completed Events Tab */}
        <TabPanel value={tabValue} index={2}>
          {completedEvents.length === 0 ? (
            <Alert severity="info">
              No completed events yet.
            </Alert>
          ) : (
            <List>
              {completedEvents.map((event, index) => (
                <React.Fragment key={event.id}>
                  <ListItem>
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: 'success.main' }}>
                        <CheckCircle />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={event.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {new Date(event.date).toLocaleDateString()} • {event.registered} attendees
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {event.location}
                          </Typography>
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <Button size="small" startIcon={<Analytics />}>
                        View Report
                      </Button>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < completedEvents.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>
      </Paper>

      {/* Create Event Dialog */}
      <Dialog open={createEventDialogOpen} onClose={() => setCreateEventDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Event</DialogTitle>
        <DialogContent>
          <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
            {eventSteps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Step 1: Basic Information */}
          {activeStep === 0 && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Event Title"
                  value={newEvent.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Event Description"
                  value={newEvent.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={newEvent.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    label="Category"
                  >
                    <MenuItem value="Career">Career</MenuItem>
                    <MenuItem value="Networking">Networking</MenuItem>
                    <MenuItem value="Workshop">Workshop</MenuItem>
                    <MenuItem value="Business">Business</MenuItem>
                    <MenuItem value="Technology">Technology</MenuItem>
                    <MenuItem value="Social">Social</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Capacity"
                  type="number"
                  value={newEvent.capacity}
                  onChange={(e) => handleInputChange('capacity', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label="Time"
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label="Duration (hours)"
                  type="number"
                  step="0.5"
                  value={newEvent.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  margin="normal"
                />
              </Grid>
            </Grid>
          )}

          {/* Step 2: Details & Requirements */}
          {activeStep === 1 && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Location Type</InputLabel>
                  <Select
                    value={newEvent.locationType}
                    onChange={(e) => handleInputChange('locationType', e.target.value)}
                    label="Location Type"
                  >
                    <MenuItem value="physical">Physical Location</MenuItem>
                    <MenuItem value="virtual">Virtual Event</MenuItem>
                    <MenuItem value="hybrid">Hybrid (Both)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label={newEvent.locationType === 'virtual' ? 'Virtual Meeting Link' : 'Location Address'}
                  value={newEvent.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              
              {/* Tags */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <TextField
                    label="Add Tag"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                  />
                  <Button onClick={handleAddTag} startIcon={<Add />}>
                    Add Tag
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                  {newEvent.tags.map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      onDelete={() => handleRemoveTag(tag)}
                      size="small"
                    />
                  ))}
                </Box>
              </Grid>

              {/* Requirements */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <TextField
                    label="Add Requirement"
                    value={newRequirement}
                    onChange={(e) => setNewRequirement(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddRequirement()}
                    fullWidth
                  />
                  <Button onClick={handleAddRequirement} startIcon={<Add />}>
                    Add
                  </Button>
                </Box>
                <List dense>
                  {newEvent.requirements.map((requirement, index) => (
                    <ListItem key={index}>
                      <ListItemText primary={`• ${requirement}`} />
                      <ListItemSecondaryAction>
                        <IconButton onClick={() => handleRemoveRequirement(requirement)}>
                          <Delete />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              </Grid>

              {/* Agenda */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
                  Event Agenda
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    label="Time"
                    type="time"
                    value={newAgendaItem.time}
                    onChange={(e) => setNewAgendaItem({ ...newAgendaItem, time: e.target.value })}
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    label="Activity"
                    value={newAgendaItem.activity}
                    onChange={(e) => setNewAgendaItem({ ...newAgendaItem, activity: e.target.value })}
                    fullWidth
                  />
                  <Button onClick={handleAddAgendaItem} startIcon={<Add />}>
                    Add
                  </Button>
                </Box>
                <List dense>
                  {newEvent.agenda.map((item, index) => (
                    <ListItem key={index}>
                      <ListItemText
                        primary={item.activity}
                        secondary={item.time}
                      />
                      <ListItemSecondaryAction>
                        <IconButton onClick={() => handleRemoveAgendaItem(index)}>
                          <Delete />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              </Grid>
            </Grid>
          )}

          {/* Step 3: Settings & Publish */}
          {activeStep === 2 && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Registration Deadline"
                  type="date"
                  value={newEvent.registrationDeadline}
                  onChange={(e) => handleInputChange('registrationDeadline', e.target.value)}
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={newEvent.isPaid}
                      onChange={(e) => handleInputChange('isPaid', e.target.checked)}
                    />
                  }
                  label="Paid Event"
                />
                {newEvent.isPaid && (
                  <TextField
                    label="Ticket Price ($)"
                    type="number"
                    value={newEvent.ticketPrice}
                    onChange={(e) => handleInputChange('ticketPrice', e.target.value)}
                    margin="normal"
                    sx={{ ml: 2 }}
                  />
                )}
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={newEvent.isPublic}
                      onChange={(e) => handleInputChange('isPublic', e.target.checked)}
                    />
                  }
                  label="Public Event (visible to all)"
                />
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={newEvent.allowRegistration}
                      onChange={(e) => handleInputChange('allowRegistration', e.target.checked)}
                    />
                  }
                  label="Allow Registration"
                />
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={newEvent.sendReminders}
                      onChange={(e) => handleInputChange('sendReminders', e.target.checked)}
                    />
                  }
                  label="Send Email Reminders to Registrants"
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateEventDialogOpen(false)}>Cancel</Button>
          {activeStep > 0 && (
            <Button onClick={() => setActiveStep(activeStep - 1)}>
              Back
            </Button>
          )}
          {activeStep < eventSteps.length - 1 ? (
            <Button
              variant="contained"
              onClick={() => setActiveStep(activeStep + 1)}
              disabled={!newEvent.title || !newEvent.description || !newEvent.date}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleCreateEvent}
              disabled={!newEvent.title || !newEvent.description || !newEvent.date}
            >
              Create Event
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Event Details Dialog */}
      <Dialog open={eventDetailsDialogOpen} onClose={() => setEventDetailsDialogOpen(false)} maxWidth="md" fullWidth>
        {selectedEvent && (
          <>
            <DialogTitle>{selectedEvent.title}</DialogTitle>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Date & Time</Typography>
                  <Typography variant="body1">
                    {new Date(selectedEvent.date).toLocaleDateString()} at {selectedEvent.time}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Location</Typography>
                  <Typography variant="body1">{selectedEvent.location}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Registrations</Typography>
                  <Typography variant="body1">
                    {selectedEvent.registered}/{selectedEvent.capacity}
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={(selectedEvent.registered / selectedEvent.capacity) * 100} 
                    sx={{ mt: 1 }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Status</Typography>
                  <Chip label={getEventStatus(selectedEvent)} color={getStatusColor(getEventStatus(selectedEvent))} />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="textSecondary">Description</Typography>
                  <Typography variant="body1">{selectedEvent.description}</Typography>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setEventDetailsDialogOpen(false)}>Close</Button>
              <Button startIcon={<Edit />}>Edit Event</Button>
              <Button startIcon={<Analytics />}>View Analytics</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default EventHosting;