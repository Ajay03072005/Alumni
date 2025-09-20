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
  InputAdornment,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  ListItemIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Badge,
  Divider,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Menu,
  MenuItem as MenuItemComponent,
  LinearProgress,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Search,
  Person,
  Business,
  LocationOn,
  School,
  Work,
  Phone,
  Email,
  LinkedIn,
  Message,
  PersonAdd,
  Group,
  Event,
  Star,
  StarBorder,
  FilterList,
  Sort,
  MoreVert,
  Connect,
  Share,
  Report,
  Block,
  Send,
  Attachment,
  EmojiEmotions,
  Close,
  ExpandMore,
  Verified,
  PublicRounded
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AlumniNetworking = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [connections, setConnections] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [alumni, setAlumni] = useState([]);
  const [currentStudents, setCurrentStudents] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [sortAnchorEl, setSortAnchorEl] = useState(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  
  const [filters, setFilters] = useState({
    graduationYear: '',
    field: '',
    location: '',
    company: '',
    department: '',
    connectionStatus: 'all' // all, connected, notConnected
  });

  const [sortBy, setSortBy] = useState('name'); // name, year, company, location

  useEffect(() => {
    fetchNetworkingData();
  }, []);

  const fetchNetworkingData = async () => {
    try {
      const [connectionsRes, suggestionsRes, alumniRes, studentsRes] = await Promise.all([
        api.get('/alumni/connections'),
        api.get('/alumni/connection-suggestions'),
        api.get('/alumni/directory'),
        api.get('/students/directory')
      ]);
      
      setConnections(connectionsRes.data);
      setSuggestions(suggestionsRes.data);
      setAlumni(alumniRes.data);
      setCurrentStudents(studentsRes.data);
    } catch (error) {
      console.error('Error fetching networking data:', error);
      // Set mock data for demonstration
      setConnections([
        {
          id: 1,
          firstName: 'Sarah',
          lastName: 'Johnson',
          email: 'sarah.johnson@email.com',
          graduationYear: 2018,
          department: 'Computer Science',
          currentPosition: 'Senior Software Engineer',
          company: 'TechCorp',
          location: 'San Francisco, CA',
          avatar: null,
          isVerified: true,
          connectedDate: '2025-08-15',
          mutualConnections: 5,
          skills: ['React', 'Node.js', 'Python']
        },
        {
          id: 2,
          firstName: 'Michael',
          lastName: 'Chen',
          email: 'michael.chen@email.com',
          graduationYear: 2016,
          department: 'Business Administration',
          currentPosition: 'Product Manager',
          company: 'StartupXYZ',
          location: 'New York, NY',
          avatar: null,
          isVerified: true,
          connectedDate: '2025-07-20',
          mutualConnections: 3,
          skills: ['Product Management', 'Analytics', 'Strategy']
        }
      ]);

      setSuggestions([
        {
          id: 3,
          firstName: 'Emily',
          lastName: 'Davis',
          email: 'emily.davis@email.com',
          graduationYear: 2019,
          department: 'Marketing',
          currentPosition: 'Marketing Director',
          company: 'AdTech Solutions',
          location: 'Los Angeles, CA',
          avatar: null,
          isVerified: true,
          mutualConnections: 8,
          skills: ['Digital Marketing', 'Analytics', 'Brand Strategy'],
          reason: 'Same department'
        },
        {
          id: 4,
          firstName: 'James',
          lastName: 'Wilson',
          email: 'james.wilson@email.com',
          graduationYear: 2017,
          department: 'Engineering',
          currentPosition: 'Tech Lead',
          company: 'InnovateTech',
          location: 'Seattle, WA',
          avatar: null,
          isVerified: false,
          mutualConnections: 2,
          skills: ['Java', 'Microservices', 'Cloud'],
          reason: 'Similar career path'
        }
      ]);

      setAlumni([
        {
          id: 5,
          firstName: 'Lisa',
          lastName: 'Anderson',
          email: 'lisa.anderson@email.com',
          graduationYear: 2015,
          department: 'Psychology',
          currentPosition: 'HR Director',
          company: 'Corporate Solutions',
          location: 'Chicago, IL',
          avatar: null,
          isVerified: true,
          skills: ['HR Management', 'Psychology', 'Leadership']
        },
        {
          id: 6,
          firstName: 'David',
          lastName: 'Brown',
          email: 'david.brown@email.com',
          graduationYear: 2020,
          department: 'Finance',
          currentPosition: 'Financial Analyst',
          company: 'Investment Bank',
          location: 'Boston, MA',
          avatar: null,
          isVerified: true,
          skills: ['Financial Analysis', 'Investment', 'Risk Management']
        }
      ]);

      setCurrentStudents([
        {
          id: 7,
          firstName: 'Amanda',
          lastName: 'Taylor',
          email: 'amanda.taylor@student.edu',
          year: 'Senior',
          department: 'Computer Science',
          expectedGraduation: 2026,
          interests: ['Software Development', 'AI', 'Machine Learning'],
          avatar: null,
          gpa: 3.8
        },
        {
          id: 8,
          firstName: 'Robert',
          lastName: 'Garcia',
          email: 'robert.garcia@student.edu',
          year: 'Junior',
          department: 'Business',
          expectedGraduation: 2027,
          interests: ['Entrepreneurship', 'Marketing', 'Finance'],
          avatar: null,
          gpa: 3.6
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleConnect = async (profileId) => {
    try {
      await api.post(`/alumni/connect/${profileId}`);
      // Update UI to reflect connection
      console.log('Connection request sent');
    } catch (error) {
      console.error('Error connecting:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!messageText.trim()) return;
    
    try {
      await api.post('/messages/send', {
        recipientId: selectedProfile.id,
        message: messageText
      });
      setMessageText('');
      setMessageDialogOpen(false);
      console.log('Message sent');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const filteredData = (data) => {
    return data.filter(person => {
      const matchesSearch = (
        person.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.currentPosition?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.department?.toLowerCase().includes(searchTerm.toLowerCase())
      );

      const matchesFilters = (
        (!filters.graduationYear || person.graduationYear?.toString() === filters.graduationYear) &&
        (!filters.field || person.department?.toLowerCase().includes(filters.field.toLowerCase())) &&
        (!filters.location || person.location?.toLowerCase().includes(filters.location.toLowerCase())) &&
        (!filters.company || person.company?.toLowerCase().includes(filters.company.toLowerCase()))
      );

      return matchesSearch && matchesFilters;
    });
  };

  const sortData = (data) => {
    return [...data].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
        case 'year':
          return (b.graduationYear || 0) - (a.graduationYear || 0);
        case 'company':
          return (a.company || '').localeCompare(b.company || '');
        case 'location':
          return (a.location || '').localeCompare(b.location || '');
        default:
          return 0;
      }
    });
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading networking data...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`networking-tabpanel-${index}`}
      aria-labelledby={`networking-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  const ProfileCard = ({ person, showConnectButton = false, showMessageButton = false, connectionStatus = null }) => (
    <Card elevation={2} sx={{ mb: 2, transition: 'all 0.3s', '&:hover': { elevation: 4 } }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={person.isVerified ? <Verified color="primary" sx={{ fontSize: 16 }} /> : null}
          >
            <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main' }}>
              {person.avatar ? (
                <img src={person.avatar} alt={`${person.firstName} ${person.lastName}`} />
              ) : (
                getInitials(person.firstName, person.lastName)
              )}
            </Avatar>
          </Badge>
          
          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Typography variant="h6" component="h3">
                  {person.firstName} {person.lastName}
                  {person.isVerified && (
                    <Tooltip title="Verified Alumni">
                      <Verified color="primary" sx={{ ml: 1, fontSize: 18 }} />
                    </Tooltip>
                  )}
                </Typography>
                <Typography variant="subtitle1" color="primary" gutterBottom>
                  {person.currentPosition || `${person.year} Year Student`}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  {person.company && <><Business sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />{person.company}</>}
                  {person.department && <><School sx={{ fontSize: 16, mr: 0.5, ml: 1, verticalAlign: 'text-bottom' }} />{person.department}</>}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  {person.location && <><LocationOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />{person.location}</>}
                  {person.graduationYear && ` • Class of ${person.graduationYear}`}
                  {person.expectedGraduation && ` • Graduating ${person.expectedGraduation}`}
                </Typography>
                
                {person.mutualConnections > 0 && (
                  <Typography variant="caption" color="textSecondary">
                    <Group sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'text-bottom' }} />
                    {person.mutualConnections} mutual connections
                  </Typography>
                )}

                {person.reason && (
                  <Typography variant="caption" color="primary" sx={{ display: 'block', mt: 0.5 }}>
                    Suggested: {person.reason}
                  </Typography>
                )}
              </Box>
              
              <IconButton size="small">
                <MoreVert />
              </IconButton>
            </Box>

            {/* Skills */}
            {(person.skills || person.interests) && (
              <Box sx={{ mt: 2, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {(person.skills || person.interests)?.slice(0, 4).map((skill, index) => (
                  <Chip key={index} label={skill} size="small" variant="outlined" />
                ))}
                {(person.skills || person.interests)?.length > 4 && (
                  <Chip label={`+${(person.skills || person.interests).length - 4} more`} size="small" variant="outlined" />
                )}
              </Box>
            )}

            {/* Action buttons */}
            <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  setSelectedProfile(person);
                  setProfileDialogOpen(true);
                }}
              >
                View Profile
              </Button>
              
              {showConnectButton && (
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<PersonAdd />}
                  onClick={() => handleConnect(person.id)}
                >
                  Connect
                </Button>
              )}
              
              {showMessageButton && (
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Message />}
                  onClick={() => {
                    setSelectedProfile(person);
                    setMessageDialogOpen(true);
                  }}
                >
                  Message
                </Button>
              )}

              {connectionStatus && (
                <Chip 
                  label={connectionStatus} 
                  size="small" 
                  color={connectionStatus === 'Connected' ? 'success' : 'default'}
                />
              )}
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Alumni Network
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Connect with fellow alumni and current students to expand your professional network
        </Typography>
      </Paper>

      {/* Search and Filters */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search by name, company, position, or field..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                startIcon={<FilterList />}
                onClick={(e) => setFilterAnchorEl(e.currentTarget)}
              >
                Filter
              </Button>
              <Button
                startIcon={<Sort />}
                onClick={(e) => setSortAnchorEl(e.currentTarget)}
              >
                Sort
              </Button>
            </Box>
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
          <Tab label={`My Connections (${connections.length})`} />
          <Tab label={`Suggestions (${suggestions.length})`} />
          <Tab label={`Alumni Directory (${alumni.length})`} />
          <Tab label={`Current Students (${currentStudents.length})`} />
        </Tabs>

        {/* Connections Tab */}
        <TabPanel value={tabValue} index={0}>
          {connections.length === 0 ? (
            <Alert severity="info">
              You haven't connected with anyone yet. Check out the suggestions or browse the alumni directory to start networking!
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {sortData(filteredData(connections)).map((person) => (
                <Grid item xs={12} key={person.id}>
                  <ProfileCard 
                    person={person} 
                    showMessageButton={true}
                    connectionStatus="Connected"
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>

        {/* Suggestions Tab */}
        <TabPanel value={tabValue} index={1}>
          {suggestions.length === 0 ? (
            <Alert severity="info">
              No suggestions available at the moment. Complete your profile to get better connection suggestions!
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {sortData(filteredData(suggestions)).map((person) => (
                <Grid item xs={12} key={person.id}>
                  <ProfileCard 
                    person={person} 
                    showConnectButton={true}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>

        {/* Alumni Directory Tab */}
        <TabPanel value={tabValue} index={2}>
          {alumni.length === 0 ? (
            <Alert severity="info">
              No alumni profiles found. Encourage more alumni to join the platform!
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {sortData(filteredData(alumni)).map((person) => (
                <Grid item xs={12} key={person.id}>
                  <ProfileCard 
                    person={person} 
                    showConnectButton={true}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>

        {/* Current Students Tab */}
        <TabPanel value={tabValue} index={3}>
          {currentStudents.length === 0 ? (
            <Alert severity="info">
              No current students found in the directory.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {sortData(filteredData(currentStudents)).map((person) => (
                <Grid item xs={12} key={person.id}>
                  <ProfileCard 
                    person={person} 
                    showConnectButton={true}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>
      </Paper>

      {/* Filter Menu */}
      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={() => setFilterAnchorEl(null)}
      >
        <MenuItemComponent onClick={() => setFilterDialogOpen(true)}>
          Advanced Filters
        </MenuItemComponent>
        <MenuItemComponent onClick={() => {
          setFilters({
            graduationYear: '',
            field: '',
            location: '',
            company: '',
            department: '',
            connectionStatus: 'all'
          });
          setFilterAnchorEl(null);
        }}>
          Clear Filters
        </MenuItemComponent>
      </Menu>

      {/* Sort Menu */}
      <Menu
        anchorEl={sortAnchorEl}
        open={Boolean(sortAnchorEl)}
        onClose={() => setSortAnchorEl(null)}
      >
        <MenuItemComponent onClick={() => { setSortBy('name'); setSortAnchorEl(null); }}>
          Sort by Name
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('year'); setSortAnchorEl(null); }}>
          Sort by Graduation Year
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('company'); setSortAnchorEl(null); }}>
          Sort by Company
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('location'); setSortAnchorEl(null); }}>
          Sort by Location
        </MenuItemComponent>
      </Menu>

      {/* Advanced Filter Dialog */}
      <Dialog open={filterDialogOpen} onClose={() => setFilterDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Advanced Filters</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Graduation Year"
                value={filters.graduationYear}
                onChange={(e) => setFilters({ ...filters, graduationYear: e.target.value })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Field of Study"
                value={filters.field}
                onChange={(e) => setFilters({ ...filters, field: e.target.value })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Location"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Company"
                value={filters.company}
                onChange={(e) => setFilters({ ...filters, company: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Connection Status</InputLabel>
                <Select
                  value={filters.connectionStatus}
                  onChange={(e) => setFilters({ ...filters, connectionStatus: e.target.value })}
                  label="Connection Status"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="connected">Connected</MenuItem>
                  <MenuItem value="notConnected">Not Connected</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFilterDialogOpen(false)}>Cancel</Button>
          <Button onClick={() => {
            setFilters({
              graduationYear: '',
              field: '',
              location: '',
              company: '',
              department: '',
              connectionStatus: 'all'
            });
          }}>
            Clear All
          </Button>
          <Button variant="contained" onClick={() => setFilterDialogOpen(false)}>
            Apply Filters
          </Button>
        </DialogActions>
      </Dialog>

      {/* Profile Details Dialog */}
      <Dialog open={profileDialogOpen} onClose={() => setProfileDialogOpen(false)} maxWidth="md" fullWidth>
        {selectedProfile && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main' }}>
                  {selectedProfile.avatar ? (
                    <img src={selectedProfile.avatar} alt={`${selectedProfile.firstName} ${selectedProfile.lastName}`} />
                  ) : (
                    getInitials(selectedProfile.firstName, selectedProfile.lastName)
                  )}
                </Avatar>
                <Box>
                  <Typography variant="h5">
                    {selectedProfile.firstName} {selectedProfile.lastName}
                    {selectedProfile.isVerified && (
                      <Verified color="primary" sx={{ ml: 1, fontSize: 24 }} />
                    )}
                  </Typography>
                  <Typography variant="subtitle1" color="textSecondary">
                    {selectedProfile.currentPosition || `${selectedProfile.year} Year Student`}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Professional Information</Typography>
                  <List dense>
                    {selectedProfile.company && (
                      <ListItem>
                        <ListItemIcon><Business /></ListItemIcon>
                        <ListItemText primary="Company" secondary={selectedProfile.company} />
                      </ListItem>
                    )}
                    {selectedProfile.department && (
                      <ListItem>
                        <ListItemIcon><School /></ListItemIcon>
                        <ListItemText primary="Department" secondary={selectedProfile.department} />
                      </ListItem>
                    )}
                    {selectedProfile.location && (
                      <ListItem>
                        <ListItemIcon><LocationOn /></ListItemIcon>
                        <ListItemText primary="Location" secondary={selectedProfile.location} />
                      </ListItem>
                    )}
                    {selectedProfile.graduationYear && (
                      <ListItem>
                        <ListItemIcon><School /></ListItemIcon>
                        <ListItemText primary="Graduation Year" secondary={selectedProfile.graduationYear} />
                      </ListItem>
                    )}
                  </List>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Contact Information</Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon><Email /></ListItemIcon>
                      <ListItemText primary="Email" secondary={selectedProfile.email} />
                    </ListItem>
                    {selectedProfile.phone && (
                      <ListItem>
                        <ListItemIcon><Phone /></ListItemIcon>
                        <ListItemText primary="Phone" secondary={selectedProfile.phone} />
                      </ListItem>
                    )}
                    {selectedProfile.linkedin && (
                      <ListItem>
                        <ListItemIcon><LinkedIn /></ListItemIcon>
                        <ListItemText primary="LinkedIn" secondary={selectedProfile.linkedin} />
                      </ListItem>
                    )}
                  </List>
                </Grid>

                {(selectedProfile.skills || selectedProfile.interests) && (
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>
                      {selectedProfile.skills ? 'Skills' : 'Interests'}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {(selectedProfile.skills || selectedProfile.interests)?.map((skill, index) => (
                        <Chip key={index} label={skill} color="primary" variant="outlined" />
                      ))}
                    </Box>
                  </Grid>
                )}

                {selectedProfile.mutualConnections > 0 && (
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Mutual Connections</Typography>
                    <Typography variant="body2" color="textSecondary">
                      You have {selectedProfile.mutualConnections} mutual connections with {selectedProfile.firstName}.
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setProfileDialogOpen(false)}>Close</Button>
              <Button startIcon={<Share />}>Share Profile</Button>
              <Button startIcon={<Message />} onClick={() => {
                setProfileDialogOpen(false);
                setMessageDialogOpen(true);
              }}>
                Send Message
              </Button>
              <Button variant="contained" startIcon={<PersonAdd />} onClick={() => handleConnect(selectedProfile.id)}>
                Connect
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Message Dialog */}
      <Dialog open={messageDialogOpen} onClose={() => setMessageDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Send Message to {selectedProfile?.firstName} {selectedProfile?.lastName}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Write your message here..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            margin="normal"
          />
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <IconButton size="small">
              <Attachment />
            </IconButton>
            <IconButton size="small">
              <EmojiEmotions />
            </IconButton>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setMessageDialogOpen(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            startIcon={<Send />} 
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
          >
            Send Message
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AlumniNetworking;