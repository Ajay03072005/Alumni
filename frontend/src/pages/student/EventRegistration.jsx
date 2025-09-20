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
  CardMedia,
  Button,
  TextField,
  InputAdornment,
  Chip,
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
  Avatar,
  Divider,
  LinearProgress,
  Tabs,
  Tab,
  Alert,
  Badge,
  IconButton
} from '@mui/material';
import {
  Search,
  Event,
  LocationOn,
  Schedule,
  People,
  BookmarkBorder,
  Bookmark,
  CalendarToday,
  Person,
  Business,
  School,
  Groups,
  Work,
  SportsEsports,
  Celebration,
  FilterList,
  Share,
  Notifications
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const EventRegistration = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [events, setEvents] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [savedEvents, setSavedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventDetailsOpen, setEventDetailsOpen] = useState(false);
  const [registrationDialogOpen, setRegistrationDialogOpen] = useState(false);
  const [additionalInfo, setAdditionalInfo] = useState('');

  useEffect(() => {
    fetchEventData();
  }, []);

  const fetchEventData = async () => {
    try {
      const [eventsResponse, registeredResponse, savedResponse] = await Promise.all([
        api.get('/students/events'),
        api.get('/students/registered-events'),
        api.get('/students/saved-events')
      ]);
      setEvents(eventsResponse.data);
      setRegisteredEvents(registeredResponse.data);
      setSavedEvents(savedResponse.data);
    } catch (error) {
      console.error('Error fetching event data:', error);
      // Set mock data for demonstration
      setEvents([
        {
          id: 1,
          title: 'Career Fair 2025',
          category: 'Career',
          organizer: 'Career Services',
          date: '2025-09-25',
          time: '10:00 AM - 4:00 PM',
          location: 'Student Center Ballroom',
          capacity: 500,
          registered: 247,
          description: 'Connect with top employers from various industries. Bring your resume and dress professionally.',
          image: null,
          tags: ['Career', 'Networking', 'Professional'],
          requirements: ['Updated resume', 'Professional attire'],
          agenda: [
            { time: '10:00 AM', activity: 'Registration & Welcome' },
            { time: '10:30 AM', activity: 'Company Presentations' },
            { time: '12:00 PM', activity: 'Lunch & Networking' },
            { time: '1:00 PM', activity: 'One-on-One Interviews' },
            { time: '4:00 PM', activity: 'Closing Remarks' }
          ]
        },
        {
          id: 2,
          title: 'Alumni Networking Night',
          category: 'Networking',
          organizer: 'Alumni Association',
          date: '2025-09-30',
          time: '6:00 PM - 9:00 PM',
          location: 'Faculty Lounge',
          capacity: 100,
          registered: 67,
          description: 'Meet successful alumni from your field. Great opportunity for mentorship and career advice.',
          image: null,
          tags: ['Alumni', 'Networking', 'Mentorship'],
          requirements: ['RSVP required'],
          agenda: [
            { time: '6:00 PM', activity: 'Welcome Reception' },
            { time: '6:30 PM', activity: 'Speed Networking' },
            { time: '7:30 PM', activity: 'Panel Discussion' },
            { time: '8:30 PM', activity: 'Open Networking' }
          ]
        },
        {
          id: 3,
          title: 'Tech Workshop: Advanced React',
          category: 'Workshop',
          organizer: 'CS Department',
          date: '2025-10-05',
          time: '2:00 PM - 5:00 PM',
          location: 'Computer Lab A',
          capacity: 30,
          registered: 28,
          description: 'Deep dive into advanced React concepts including hooks, context, and performance optimization.',
          image: null,
          tags: ['Technology', 'Programming', 'React'],
          requirements: ['Basic React knowledge', 'Laptop required'],
          agenda: [
            { time: '2:00 PM', activity: 'Advanced Hooks' },
            { time: '3:00 PM', activity: 'Context & State Management' },
            { time: '4:00 PM', activity: 'Performance Optimization' },
            { time: '5:00 PM', activity: 'Q&A Session' }
          ]
        },
        {
          id: 4,
          title: 'Entrepreneurship Summit',
          category: 'Business',
          organizer: 'Business School',
          date: '2025-10-12',
          time: '9:00 AM - 6:00 PM',
          location: 'Business School Auditorium',
          capacity: 200,
          registered: 156,
          description: 'Learn from successful entrepreneurs and startup founders. Pitch competition included.',
          image: null,
          tags: ['Entrepreneurship', 'Business', 'Startups'],
          requirements: ['Business plan (for pitch competition)'],
          agenda: [
            { time: '9:00 AM', activity: 'Keynote Speech' },
            { time: '10:30 AM', activity: 'Panel: Startup Stories' },
            { time: '12:00 PM', activity: 'Lunch & Networking' },
            { time: '1:30 PM', activity: 'Pitch Competition' },
            { time: '4:00 PM', activity: 'Funding Workshop' },
            { time: '5:30 PM', activity: 'Awards & Closing' }
          ]
        },
        {
          id: 5,
          title: 'Cultural Festival',
          category: 'Cultural',
          organizer: 'Student Activities',
          date: '2025-10-18',
          time: '11:00 AM - 8:00 PM',
          location: 'Campus Quad',
          capacity: 1000,
          registered: 432,
          description: 'Celebrate diversity with food, music, and performances from around the world.',
          image: null,
          tags: ['Culture', 'Festival', 'Food', 'Music'],
          requirements: ['None'],
          agenda: [
            { time: '11:00 AM', activity: 'Opening Ceremony' },
            { time: '12:00 PM', activity: 'Cultural Performances' },
            { time: '2:00 PM', activity: 'International Food Fair' },
            { time: '4:00 PM', activity: 'Music & Dance' },
            { time: '6:00 PM', activity: 'Art Exhibition' },
            { time: '8:00 PM', activity: 'Closing Celebration' }
          ]
        }
      ]);
      setRegisteredEvents([]);
      setSavedEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setEventDetailsOpen(true);
  };

  const handleSaveEvent = async (eventId) => {
    try {
      await api.post(`/students/save-event/${eventId}`);
      setSavedEvents([...savedEvents, events.find(event => event.id === eventId)]);
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  const handleUnsaveEvent = async (eventId) => {
    try {
      await api.delete(`/students/save-event/${eventId}`);
      setSavedEvents(savedEvents.filter(event => event.id !== eventId));
    } catch (error) {
      console.error('Error unsaving event:', error);
    }
  };

  const handleRegisterForEvent = async () => {
    try {
      await api.post(`/students/register-event/${selectedEvent.id}`, {
        additionalInfo
      });
      setRegisteredEvents([...registeredEvents, { ...selectedEvent, registrationDate: new Date() }]);
      setRegistrationDialogOpen(false);
      setEventDetailsOpen(false);
      setAdditionalInfo('');
    } catch (error) {
      console.error('Error registering for event:', error);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !categoryFilter || event.category === categoryFilter;
    const matchesLocation = !locationFilter || event.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesDate = !dateFilter || event.date >= dateFilter;
    
    return matchesSearch && matchesCategory && matchesLocation && matchesDate;
  });

  const isRegistered = (eventId) => {
    return registeredEvents.some(event => event.id === eventId);
  };

  const isSaved = (eventId) => {
    return savedEvents.some(event => event.id === eventId);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Career': <Work />,
      'Networking': <Groups />,
      'Workshop': <School />,
      'Business': <Business />,
      'Cultural': <Celebration />,
      'Sports': <SportsEsports />
    };
    return icons[category] || <Event />;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Career': 'primary',
      'Networking': 'secondary',
      'Workshop': 'info',
      'Business': 'warning',
      'Cultural': 'success',
      'Sports': 'error'
    };
    return colors[category] || 'default';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading events...</Typography>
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

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Campus Events
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Discover and register for exciting events, workshops, and networking opportunities
        </Typography>
      </Paper>

      {/* Search and Filters */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                label="Category"
              >
                <MenuItem value="">All Categories</MenuItem>
                <MenuItem value="Career">Career</MenuItem>
                <MenuItem value="Networking">Networking</MenuItem>
                <MenuItem value="Workshop">Workshop</MenuItem>
                <MenuItem value="Business">Business</MenuItem>
                <MenuItem value="Cultural">Cultural</MenuItem>
                <MenuItem value="Sports">Sports</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <TextField
              fullWidth
              placeholder="Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOn />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <TextField
              fullWidth
              type="date"
              label="From Date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterList />}
              sx={{ height: '56px' }}
            >
              More Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Tabs */}
      <Paper elevation={2}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
        >
          <Tab label={`All Events (${filteredEvents.length})`} />
          <Tab label={`My Registrations (${registeredEvents.length})`} />
          <Tab label={`Saved Events (${savedEvents.length})`} />
        </Tabs>

        {/* All Events Tab */}
        <TabPanel value={tabValue} index={0}>
          {filteredEvents.length === 0 ? (
            <Alert severity="info">
              No events found matching your criteria. Try adjusting your search filters.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {filteredEvents.map((event) => (
                <Grid item xs={12} md={6} lg={4} key={event.id}>
                  <Card elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {event.image && (
                      <CardMedia
                        component="img"
                        height="140"
                        image={event.image}
                        alt={event.title}
                      />
                    )}
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" component="h3" gutterBottom>
                          {event.title}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => isSaved(event.id) 
                            ? handleUnsaveEvent(event.id) 
                            : handleSaveEvent(event.id)
                          }
                        >
                          {isSaved(event.id) ? 
                            <Bookmark color="primary" /> : 
                            <BookmarkBorder />
                          }
                        </IconButton>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Avatar sx={{ width: 24, height: 24, mr: 1, bgcolor: getCategoryColor(event.category) + '.main' }}>
                          {getCategoryIcon(event.category)}
                        </Avatar>
                        <Typography variant="body2" color="textSecondary">
                          {event.organizer}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        <Chip 
                          label={event.category} 
                          size="small" 
                          color={getCategoryColor(event.category)}
                        />
                        <Chip 
                          icon={<CalendarToday />} 
                          label={new Date(event.date).toLocaleDateString()} 
                          size="small" 
                          variant="outlined" 
                        />
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Schedule sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="textSecondary">
                          {event.time}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="textSecondary">
                          {event.location}
                        </Typography>
                      </Box>

                      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                        {event.description.substring(0, 100)}...
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <People sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2" color="textSecondary">
                            {event.registered}/{event.capacity}
                          </Typography>
                        </Box>
                        {isRegistered(event.id) && (
                          <Chip label="Registered" size="small" color="success" />
                        )}
                      </Box>

                      <LinearProgress 
                        variant="determinate" 
                        value={(event.registered / event.capacity) * 100} 
                        sx={{ mt: 1, height: 4, borderRadius: 2 }}
                      />
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => handleEventClick(event)}
                      >
                        View Details
                      </Button>
                      {!isRegistered(event.id) && event.registered < event.capacity && (
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => {
                            setSelectedEvent(event);
                            setRegistrationDialogOpen(true);
                          }}
                        >
                          Register
                        </Button>
                      )}
                      {event.registered >= event.capacity && !isRegistered(event.id) && (
                        <Chip label="Full" size="small" color="error" />
                      )}
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>

        {/* My Registrations Tab */}
        <TabPanel value={tabValue} index={1}>
          {registeredEvents.length === 0 ? (
            <Alert severity="info">
              No event registrations yet. Register for events you're interested in!
            </Alert>
          ) : (
            <List>
              {registeredEvents.map((event, index) => (
                <React.Fragment key={event.id}>
                  <ListItem>
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: getCategoryColor(event.category) + '.main' }}>
                        {getCategoryIcon(event.category)}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={event.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {new Date(event.date).toLocaleDateString()} • {event.time}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {event.location}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Registered: {new Date(event.registrationDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleEventClick(event)}
                    >
                      View Event
                    </Button>
                  </ListItem>
                  {index < registeredEvents.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>

        {/* Saved Events Tab */}
        <TabPanel value={tabValue} index={2}>
          {savedEvents.length === 0 ? (
            <Alert severity="info">
              No saved events yet. Save events you're interested in for easy access later.
            </Alert>
          ) : (
            <List>
              {savedEvents.map((event, index) => (
                <React.Fragment key={event.id}>
                  <ListItem>
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: getCategoryColor(event.category) + '.main' }}>
                        {getCategoryIcon(event.category)}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={event.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {new Date(event.date).toLocaleDateString()} • {event.time}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {event.location} • {event.registered}/{event.capacity} registered
                          </Typography>
                        </Box>
                      }
                    />
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleEventClick(event)}
                      sx={{ mr: 1 }}
                    >
                      View
                    </Button>
                    <IconButton onClick={() => handleUnsaveEvent(event.id)}>
                      <Bookmark color="primary" />
                    </IconButton>
                  </ListItem>
                  {index < savedEvents.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>
      </Paper>

      {/* Event Details Dialog */}
      <Dialog open={eventDetailsOpen} onClose={() => setEventDetailsOpen(false)} maxWidth="md" fullWidth>
        {selectedEvent && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ mr: 2, bgcolor: getCategoryColor(selectedEvent.category) + '.main' }}>
                  {getCategoryIcon(selectedEvent.category)}
                </Avatar>
                <Box>
                  <Typography variant="h6">{selectedEvent.title}</Typography>
                  <Typography variant="subtitle2" color="textSecondary">
                    Organized by {selectedEvent.organizer}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Date & Time</Typography>
                  <Typography variant="body1">{new Date(selectedEvent.date).toLocaleDateString()}</Typography>
                  <Typography variant="body1">{selectedEvent.time}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Location</Typography>
                  <Typography variant="body1">{selectedEvent.location}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Capacity</Typography>
                  <Typography variant="body1">{selectedEvent.registered}/{selectedEvent.capacity} registered</Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={(selectedEvent.registered / selectedEvent.capacity) * 100} 
                    sx={{ mt: 1 }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Category</Typography>
                  <Chip label={selectedEvent.category} color={getCategoryColor(selectedEvent.category)} />
                </Grid>
              </Grid>

              <Typography variant="h6" gutterBottom>Description</Typography>
              <Typography variant="body2" paragraph>{selectedEvent.description}</Typography>

              <Typography variant="h6" gutterBottom>Event Agenda</Typography>
              <List dense>
                {selectedEvent.agenda?.map((item, index) => (
                  <ListItem key={index}>
                    <ListItemText
                      primary={item.activity}
                      secondary={item.time}
                    />
                  </ListItem>
                ))}
              </List>

              <Typography variant="h6" gutterBottom>Requirements</Typography>
              <List dense>
                {selectedEvent.requirements?.map((req, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={`• ${req}`} />
                  </ListItem>
                ))}
              </List>

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                {selectedEvent.tags?.map((tag, index) => (
                  <Chip key={index} label={tag} size="small" variant="outlined" />
                ))}
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setEventDetailsOpen(false)}>Close</Button>
              <Button startIcon={<Share />}>Share</Button>
              {!isRegistered(selectedEvent.id) && selectedEvent.registered < selectedEvent.capacity && (
                <Button
                  variant="contained"
                  onClick={() => {
                    setRegistrationDialogOpen(true);
                    setEventDetailsOpen(false);
                  }}
                >
                  Register Now
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Registration Dialog */}
      <Dialog open={registrationDialogOpen} onClose={() => setRegistrationDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Register for {selectedEvent?.title}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="textSecondary" paragraph>
            You're about to register for this event. Please provide any additional information below.
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Additional Information (Optional)"
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            placeholder="Any dietary restrictions, questions, or special requirements..."
            margin="normal"
          />
          
          {selectedEvent?.requirements && selectedEvent.requirements.length > 0 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Please remember to bring: {selectedEvent.requirements.join(', ')}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRegistrationDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleRegisterForEvent}
          >
            Confirm Registration
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EventRegistration;