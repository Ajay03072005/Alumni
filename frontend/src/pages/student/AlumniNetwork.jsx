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
  InputAdornment,
  Avatar,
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
  ListItemAvatar,
  Divider,
  LinearProgress,
  Tabs,
  Tab,
  Alert,
  IconButton,
  Badge,
  Tooltip
} from '@mui/material';
import {
  Search,
  Work,
  LocationOn,
  School,
  Person,
  Message,
  Connect,
  Star,
  Business,
  LinkedIn,
  Email,
  Phone,
  Language,
  Group,
  EmojiEvents,
  TrendingUp,
  FilterList,
  PersonAdd
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AlumniNetwork = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [alumni, setAlumni] = useState([]);
  const [connections, setConnections] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [graduationYearFilter, setGraduationYearFilter] = useState('');
  const [selectedAlumni, setSelectedAlumni] = useState(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [connectDialogOpen, setConnectDialogOpen] = useState(false);
  const [mentorshipDialogOpen, setMentorshipDialogOpen] = useState(false);
  const [connectionMessage, setConnectionMessage] = useState('');
  const [mentorshipRequest, setMentorshipRequest] = useState('');

  useEffect(() => {
    fetchNetworkData();
  }, []);

  const fetchNetworkData = async () => {
    try {
      const [alumniResponse, connectionsResponse, mentorsResponse] = await Promise.all([
        api.get('/students/alumni-network'),
        api.get('/students/connections'),
        api.get('/students/mentors')
      ]);
      setAlumni(alumniResponse.data);
      setConnections(connectionsResponse.data);
      setMentors(mentorsResponse.data);
    } catch (error) {
      console.error('Error fetching network data:', error);
      // Set mock data for demonstration
      setAlumni([
        {
          id: 1,
          firstName: 'Sarah',
          lastName: 'Johnson',
          email: 'sarah.johnson@email.com',
          profilePicture: null,
          currentPosition: 'Senior Software Engineer',
          company: 'Google',
          industry: 'Technology',
          location: 'Mountain View, CA',
          graduationYear: 2018,
          degree: 'Computer Science',
          skills: ['React', 'Python', 'Machine Learning', 'Cloud Computing'],
          bio: 'Passionate about building scalable software solutions and mentoring upcoming developers.',
          experience: 6,
          linkedinUrl: 'https://linkedin.com/in/sarahjohnson',
          achievements: ['Tech Lead', 'Published Researcher', 'Conference Speaker'],
          mentorshipAvailable: true,
          responseRate: 95,
          verified: true
        },
        {
          id: 2,
          firstName: 'Michael',
          lastName: 'Chen',
          email: 'michael.chen@email.com',
          profilePicture: null,
          currentPosition: 'Product Manager',
          company: 'Microsoft',
          industry: 'Technology',
          location: 'Seattle, WA',
          graduationYear: 2016,
          degree: 'Business Administration',
          skills: ['Product Strategy', 'Data Analysis', 'Agile', 'Leadership'],
          bio: 'Leading product teams to build innovative solutions that impact millions of users.',
          experience: 8,
          linkedinUrl: 'https://linkedin.com/in/michaelchen',
          achievements: ['Product of the Year', 'Team Lead', 'Innovation Award'],
          mentorshipAvailable: true,
          responseRate: 88,
          verified: true
        },
        {
          id: 3,
          firstName: 'Emily',
          lastName: 'Rodriguez',
          email: 'emily.rodriguez@email.com',
          profilePicture: null,
          currentPosition: 'Data Scientist',
          company: 'Netflix',
          industry: 'Entertainment',
          location: 'Los Angeles, CA',
          graduationYear: 2019,
          degree: 'Statistics',
          skills: ['Python', 'Machine Learning', 'SQL', 'Visualization'],
          bio: 'Using data to drive content decisions and improve user experience.',
          experience: 5,
          linkedinUrl: 'https://linkedin.com/in/emilyrodriguez',
          achievements: ['Data Science Award', 'Research Publication'],
          mentorshipAvailable: false,
          responseRate: 92,
          verified: true
        },
        {
          id: 4,
          firstName: 'David',
          lastName: 'Kim',
          email: 'david.kim@email.com',
          profilePicture: null,
          currentPosition: 'Startup Founder',
          company: 'TechVenture Inc.',
          industry: 'Technology',
          location: 'San Francisco, CA',
          graduationYear: 2015,
          degree: 'Entrepreneurship',
          skills: ['Leadership', 'Strategy', 'Fundraising', 'Product Development'],
          bio: 'Building the next generation of fintech solutions for small businesses.',
          experience: 9,
          linkedinUrl: 'https://linkedin.com/in/davidkim',
          achievements: ['Successful Exit', 'Series A Funding', 'Tech Pioneer'],
          mentorshipAvailable: true,
          responseRate: 78,
          verified: true
        },
        {
          id: 5,
          firstName: 'Jessica',
          lastName: 'Wang',
          email: 'jessica.wang@email.com',
          profilePicture: null,
          currentPosition: 'UX Designer',
          company: 'Airbnb',
          industry: 'Technology',
          location: 'San Francisco, CA',
          graduationYear: 2020,
          degree: 'Design',
          skills: ['UX Design', 'Prototyping', 'User Research', 'Design Systems'],
          bio: 'Creating intuitive and delightful user experiences for global travelers.',
          experience: 4,
          linkedinUrl: 'https://linkedin.com/in/jessicawang',
          achievements: ['Design Excellence Award', 'User Impact Award'],
          mentorshipAvailable: true,
          responseRate: 96,
          verified: true
        }
      ]);
      setConnections([]);
      setMentors([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleAlumniClick = (alumniMember) => {
    setSelectedAlumni(alumniMember);
    setProfileDialogOpen(true);
  };

  const handleSendConnection = async () => {
    try {
      await api.post(`/students/connect/${selectedAlumni.id}`, {
        message: connectionMessage
      });
      setConnections([...connections, { ...selectedAlumni, connectionDate: new Date(), status: 'Pending' }]);
      setConnectDialogOpen(false);
      setProfileDialogOpen(false);
      setConnectionMessage('');
    } catch (error) {
      console.error('Error sending connection request:', error);
    }
  };

  const handleRequestMentorship = async () => {
    try {
      await api.post(`/students/request-mentorship/${selectedAlumni.id}`, {
        message: mentorshipRequest
      });
      setMentors([...mentors, { ...selectedAlumni, requestDate: new Date(), status: 'Pending' }]);
      setMentorshipDialogOpen(false);
      setProfileDialogOpen(false);
      setMentorshipRequest('');
    } catch (error) {
      console.error('Error requesting mentorship:', error);
    }
  };

  const filteredAlumni = alumni.filter(alumniMember => {
    const fullName = `${alumniMember.firstName} ${alumniMember.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchQuery.toLowerCase()) ||
                         alumniMember.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alumniMember.currentPosition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = !industryFilter || alumniMember.industry === industryFilter;
    const matchesLocation = !locationFilter || alumniMember.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesYear = !graduationYearFilter || alumniMember.graduationYear.toString() === graduationYearFilter;
    
    return matchesSearch && matchesIndustry && matchesLocation && matchesYear;
  });

  const isConnected = (alumniId) => {
    return connections.some(conn => conn.id === alumniId);
  };

  const isMentor = (alumniId) => {
    return mentors.some(mentor => mentor.id === alumniId);
  };

  const getExperienceLevel = (years) => {
    if (years <= 2) return 'Junior';
    if (years <= 5) return 'Mid-level';
    if (years <= 10) return 'Senior';
    return 'Executive';
  };

  const getResponseRateColor = (rate) => {
    if (rate >= 90) return 'success';
    if (rate >= 75) return 'info';
    if (rate >= 60) return 'warning';
    return 'error';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading alumni network...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`network-tabpanel-${index}`}
      aria-labelledby={`network-tab-${index}`}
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
          Alumni Network
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Connect with alumni, find mentors, and expand your professional network
        </Typography>
      </Paper>

      {/* Search and Filters */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              placeholder="Search alumni, companies, positions..."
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
              <InputLabel>Industry</InputLabel>
              <Select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                label="Industry"
              >
                <MenuItem value="">All Industries</MenuItem>
                <MenuItem value="Technology">Technology</MenuItem>
                <MenuItem value="Finance">Finance</MenuItem>
                <MenuItem value="Healthcare">Healthcare</MenuItem>
                <MenuItem value="Education">Education</MenuItem>
                <MenuItem value="Entertainment">Entertainment</MenuItem>
                <MenuItem value="Consulting">Consulting</MenuItem>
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
            <FormControl fullWidth>
              <InputLabel>Graduation Year</InputLabel>
              <Select
                value={graduationYearFilter}
                onChange={(e) => setGraduationYearFilter(e.target.value)}
                label="Graduation Year"
              >
                <MenuItem value="">All Years</MenuItem>
                <MenuItem value="2024">2024</MenuItem>
                <MenuItem value="2023">2023</MenuItem>
                <MenuItem value="2022">2022</MenuItem>
                <MenuItem value="2021">2021</MenuItem>
                <MenuItem value="2020">2020</MenuItem>
                <MenuItem value="2019">2019</MenuItem>
                <MenuItem value="2018">2018</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterList />}
              sx={{ height: '56px' }}
            >
              Advanced Filters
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
          <Tab label={`All Alumni (${filteredAlumni.length})`} />
          <Tab label={`My Connections (${connections.length})`} />
          <Tab label={`My Mentors (${mentors.length})`} />
        </Tabs>

        {/* All Alumni Tab */}
        <TabPanel value={tabValue} index={0}>
          {filteredAlumni.length === 0 ? (
            <Alert severity="info">
              No alumni found matching your criteria. Try adjusting your search filters.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {filteredAlumni.map((alumniMember) => (
                <Grid item xs={12} md={6} lg={4} key={alumniMember.id}>
                  <Card elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar
                          sx={{ width: 60, height: 60, mr: 2 }}
                          src={alumniMember.profilePicture}
                        >
                          {alumniMember.firstName[0]}
                        </Avatar>
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography variant="h6">
                              {alumniMember.firstName} {alumniMember.lastName}
                            </Typography>
                            {alumniMember.verified && (
                              <Tooltip title="Verified Alumni">
                                <Star sx={{ ml: 1, color: 'gold', fontSize: 16 }} />
                              </Tooltip>
                            )}
                          </Box>
                          <Typography variant="subtitle2" color="textSecondary">
                            Class of {alumniMember.graduationYear}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography variant="subtitle1" gutterBottom>
                        {alumniMember.currentPosition}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        {alumniMember.company}
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        <Chip 
                          icon={<Business />} 
                          label={alumniMember.industry} 
                          size="small" 
                          color="primary" 
                        />
                        <Chip 
                          icon={<LocationOn />} 
                          label={alumniMember.location} 
                          size="small" 
                          variant="outlined" 
                        />
                        <Chip 
                          label={getExperienceLevel(alumniMember.experience)} 
                          size="small" 
                          variant="outlined" 
                        />
                      </Box>

                      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                        {alumniMember.bio.substring(0, 100)}...
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        {alumniMember.skills.slice(0, 3).map((skill, index) => (
                          <Chip key={index} label={skill} size="small" variant="outlined" />
                        ))}
                        {alumniMember.skills.length > 3 && (
                          <Chip label={`+${alumniMember.skills.length - 3} more`} size="small" />
                        )}
                      </Box>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <TrendingUp sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                          <Typography variant="caption" color="textSecondary">
                            {alumniMember.responseRate}% response rate
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                          {alumniMember.mentorshipAvailable && (
                            <Chip label="Mentor" size="small" color="success" />
                          )}
                          {isConnected(alumniMember.id) && (
                            <Chip label="Connected" size="small" color="info" />
                          )}
                        </Box>
                      </Box>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => handleAlumniClick(alumniMember)}
                      >
                        View Profile
                      </Button>
                      {!isConnected(alumniMember.id) && (
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<PersonAdd />}
                          onClick={() => {
                            setSelectedAlumni(alumniMember);
                            setConnectDialogOpen(true);
                          }}
                        >
                          Connect
                        </Button>
                      )}
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>

        {/* My Connections Tab */}
        <TabPanel value={tabValue} index={1}>
          {connections.length === 0 ? (
            <Alert severity="info">
              No connections yet. Start connecting with alumni to build your professional network!
            </Alert>
          ) : (
            <List>
              {connections.map((connection, index) => (
                <React.Fragment key={connection.id}>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar src={connection.profilePicture}>
                        {connection.firstName[0]}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${connection.firstName} ${connection.lastName}`}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {connection.currentPosition} at {connection.company}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Connected: {new Date(connection.connectionDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <Box>
                      <Chip 
                        label={connection.status} 
                        size="small" 
                        color={connection.status === 'Connected' ? 'success' : 'warning'}
                        sx={{ mr: 1 }}
                      />
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Message />}
                      >
                        Message
                      </Button>
                    </Box>
                  </ListItem>
                  {index < connections.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>

        {/* My Mentors Tab */}
        <TabPanel value={tabValue} index={2}>
          {mentors.length === 0 ? (
            <Alert severity="info">
              No mentors yet. Request mentorship from experienced alumni in your field!
            </Alert>
          ) : (
            <List>
              {mentors.map((mentor, index) => (
                <React.Fragment key={mentor.id}>
                  <ListItem>
                    <ListItemAvatar>
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={<Star sx={{ color: 'gold', fontSize: 12 }} />}
                      >
                        <Avatar src={mentor.profilePicture}>
                          {mentor.firstName[0]}
                        </Avatar>
                      </Badge>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${mentor.firstName} ${mentor.lastName}`}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {mentor.currentPosition} at {mentor.company}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Mentorship started: {new Date(mentor.requestDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <Box>
                      <Chip 
                        label={mentor.status} 
                        size="small" 
                        color={mentor.status === 'Active' ? 'success' : 'warning'}
                        sx={{ mr: 1 }}
                      />
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<Message />}
                      >
                        Message
                      </Button>
                    </Box>
                  </ListItem>
                  {index < mentors.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>
      </Paper>

      {/* Alumni Profile Dialog */}
      <Dialog open={profileDialogOpen} onClose={() => setProfileDialogOpen(false)} maxWidth="md" fullWidth>
        {selectedAlumni && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar
                  sx={{ width: 60, height: 60, mr: 2 }}
                  src={selectedAlumni.profilePicture}
                >
                  {selectedAlumni.firstName[0]}
                </Avatar>
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="h6">
                      {selectedAlumni.firstName} {selectedAlumni.lastName}
                    </Typography>
                    {selectedAlumni.verified && (
                      <Star sx={{ ml: 1, color: 'gold' }} />
                    )}
                  </Box>
                  <Typography variant="subtitle2" color="textSecondary">
                    {selectedAlumni.currentPosition} at {selectedAlumni.company}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>Professional Info</Typography>
                  <Typography variant="body2" color="textSecondary">Industry</Typography>
                  <Typography variant="body1" gutterBottom>{selectedAlumni.industry}</Typography>
                  
                  <Typography variant="body2" color="textSecondary">Location</Typography>
                  <Typography variant="body1" gutterBottom>{selectedAlumni.location}</Typography>
                  
                  <Typography variant="body2" color="textSecondary">Experience</Typography>
                  <Typography variant="body1" gutterBottom>{selectedAlumni.experience} years</Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" gutterBottom>Education</Typography>
                  <Typography variant="body2" color="textSecondary">Degree</Typography>
                  <Typography variant="body1" gutterBottom>{selectedAlumni.degree}</Typography>
                  
                  <Typography variant="body2" color="textSecondary">Graduation Year</Typography>
                  <Typography variant="body1" gutterBottom>{selectedAlumni.graduationYear}</Typography>
                  
                  <Typography variant="body2" color="textSecondary">Response Rate</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="body1">{selectedAlumni.responseRate}%</Typography>
                    <Chip 
                      size="small" 
                      color={getResponseRateColor(selectedAlumni.responseRate)}
                      label={selectedAlumni.responseRate >= 90 ? 'Excellent' : 
                             selectedAlumni.responseRate >= 75 ? 'Good' : 'Fair'}
                      sx={{ ml: 1 }}
                    />
                  </Box>
                </Grid>
              </Grid>

              <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>About</Typography>
              <Typography variant="body2" paragraph>{selectedAlumni.bio}</Typography>

              <Typography variant="subtitle1" gutterBottom>Skills</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                {selectedAlumni.skills.map((skill, index) => (
                  <Chip key={index} label={skill} size="small" variant="outlined" />
                ))}
              </Box>

              <Typography variant="subtitle1" gutterBottom>Achievements</Typography>
              <List dense>
                {selectedAlumni.achievements.map((achievement, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={`• ${achievement}`} />
                  </ListItem>
                ))}
              </List>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setProfileDialogOpen(false)}>Close</Button>
              <Button startIcon={<LinkedIn />} color="primary">
                LinkedIn
              </Button>
              <Button startIcon={<Email />} color="primary">
                Email
              </Button>
              {!isConnected(selectedAlumni.id) && (
                <Button
                  variant="contained"
                  startIcon={<PersonAdd />}
                  onClick={() => {
                    setConnectDialogOpen(true);
                    setProfileDialogOpen(false);
                  }}
                >
                  Connect
                </Button>
              )}
              {selectedAlumni.mentorshipAvailable && !isMentor(selectedAlumni.id) && (
                <Button
                  variant="contained"
                  startIcon={<Star />}
                  onClick={() => {
                    setMentorshipDialogOpen(true);
                    setProfileDialogOpen(false);
                  }}
                >
                  Request Mentorship
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Connection Request Dialog */}
      <Dialog open={connectDialogOpen} onClose={() => setConnectDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Connect with {selectedAlumni?.firstName} {selectedAlumni?.lastName}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="textSecondary" paragraph>
            Send a personalized message to connect with this alumni member.
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Connection Message"
            value={connectionMessage}
            onChange={(e) => setConnectionMessage(e.target.value)}
            placeholder="Hi [Name], I'm a current student at [University] studying [Major]. I'd love to connect and learn about your experience in [Industry]..."
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConnectDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSendConnection}
            disabled={!connectionMessage.trim()}
          >
            Send Connection Request
          </Button>
        </DialogActions>
      </Dialog>

      {/* Mentorship Request Dialog */}
      <Dialog open={mentorshipDialogOpen} onClose={() => setMentorshipDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Request Mentorship from {selectedAlumni?.firstName} {selectedAlumni?.lastName}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="textSecondary" paragraph>
            Explain why you're interested in mentorship and what you hope to learn.
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={6}
            label="Mentorship Request"
            value={mentorshipRequest}
            onChange={(e) => setMentorshipRequest(e.target.value)}
            placeholder="I'm very interested in [field/career path] and would greatly appreciate your mentorship. I'm particularly interested in learning about..."
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setMentorshipDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleRequestMentorship}
            disabled={!mentorshipRequest.trim()}
          >
            Send Mentorship Request
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AlumniNetwork;