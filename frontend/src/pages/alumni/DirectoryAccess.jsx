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
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  LinearProgress,
  Alert,
  Tooltip,
  IconButton,
  Menu,
  MenuItem as MenuItemComponent,
  Divider,
  Badge,
  Switch,
  FormControlLabel,
  Tabs,
  Tab
} from '@mui/material';
import {
  Search,
  FilterList,
  Sort,
  Download,
  Share,
  Person,
  Business,
  LocationOn,
  School,
  Work,
  Phone,
  Email,
  LinkedIn,
  Language,
  Public,
  Verified,
  Star,
  Group,
  Message,
  PersonAdd,
  ExpandMore,
  Visibility,
  VisibilityOff,
  Edit,
  Security,
  Analytics,
  ContactMail,
  EventNote,
  TrendingUp,
  PeopleAlt,
  ImportExport,
  CloudDownload
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const DirectoryAccess = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [directoryData, setDirectoryData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [accessSettingsOpen, setAccessSettingsOpen] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [sortAnchorEl, setSortAnchorEl] = useState(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  
  const [filters, setFilters] = useState({
    graduationYear: '',
    department: '',
    location: '',
    company: '',
    industry: '',
    experienceLevel: '',
    availability: '',
    verified: false
  });

  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const [accessSettings, setAccessSettings] = useState({
    showEmail: true,
    showPhone: false,
    showLinkedIn: true,
    showDetailedProfile: true,
    allowDirectContact: true,
    showInSearch: true,
    shareAnalytics: false
  });

  const [exportOptions, setExportOptions] = useState({
    format: 'csv', // csv, excel, pdf
    includeContacts: true,
    includeProfiles: true,
    filterApplied: true
  });

  useEffect(() => {
    fetchDirectoryData();
  }, []);

  useEffect(() => {
    applyFiltersAndSort();
  }, [directoryData, filters, sortBy, sortOrder, searchTerm]);

  const fetchDirectoryData = async () => {
    try {
      const response = await api.get('/directory/alumni');
      setDirectoryData(response.data);
    } catch (error) {
      console.error('Error fetching directory data:', error);
      // Set mock data for demonstration
      setDirectoryData([
        {
          id: 1,
          firstName: 'Sarah',
          lastName: 'Johnson',
          email: 'sarah.johnson@email.com',
          phone: '+1-555-0123',
          graduationYear: 2018,
          department: 'Computer Science',
          degree: 'Bachelor of Science',
          currentPosition: 'Senior Software Engineer',
          company: 'TechCorp Inc.',
          industry: 'Technology',
          location: 'San Francisco, CA',
          country: 'United States',
          linkedin: 'https://linkedin.com/in/sarahjohnson',
          website: 'https://sarahjohnson.dev',
          bio: 'Passionate about full-stack development and mentoring',
          skills: ['React', 'Node.js', 'Python', 'AWS'],
          interests: ['Machine Learning', 'Open Source', 'Hiking'],
          isVerified: true,
          isPublic: true,
          allowContact: true,
          experienceYears: 6,
          avatar: null,
          lastLogin: '2025-09-20',
          memberSince: '2018-05-15',
          profileViews: 245,
          connections: 89
        },
        {
          id: 2,
          firstName: 'Michael',
          lastName: 'Chen',
          email: 'michael.chen@email.com',
          phone: '+1-555-0456',
          graduationYear: 2016,
          department: 'Business Administration',
          degree: 'Master of Business Administration',
          currentPosition: 'Product Manager',
          company: 'StartupXYZ',
          industry: 'Technology',
          location: 'New York, NY',
          country: 'United States',
          linkedin: 'https://linkedin.com/in/michaelchen',
          website: null,
          bio: 'Product strategy and growth specialist',
          skills: ['Product Management', 'Analytics', 'Strategy', 'Leadership'],
          interests: ['Entrepreneurship', 'Travel', 'Photography'],
          isVerified: true,
          isPublic: true,
          allowContact: true,
          experienceYears: 8,
          avatar: null,
          lastLogin: '2025-09-19',
          memberSince: '2016-12-20',
          profileViews: 178,
          connections: 156
        },
        {
          id: 3,
          firstName: 'Emily',
          lastName: 'Davis',
          email: 'emily.davis@email.com',
          phone: '+1-555-0789',
          graduationYear: 2019,
          department: 'Marketing',
          degree: 'Bachelor of Arts',
          currentPosition: 'Marketing Director',
          company: 'AdTech Solutions',
          industry: 'Advertising',
          location: 'Los Angeles, CA',
          country: 'United States',
          linkedin: 'https://linkedin.com/in/emilydavis',
          website: 'https://emilydavis.marketing',
          bio: 'Digital marketing expert with focus on data-driven strategies',
          skills: ['Digital Marketing', 'Analytics', 'Brand Strategy', 'Content Marketing'],
          interests: ['Design', 'Social Media', 'Fitness'],
          isVerified: true,
          isPublic: true,
          allowContact: true,
          experienceYears: 5,
          avatar: null,
          lastLogin: '2025-09-21',
          memberSince: '2019-06-10',
          profileViews: 134,
          connections: 203
        },
        {
          id: 4,
          firstName: 'James',
          lastName: 'Wilson',
          email: 'james.wilson@email.com',
          phone: null,
          graduationYear: 2017,
          department: 'Engineering',
          degree: 'Bachelor of Engineering',
          currentPosition: 'Tech Lead',
          company: 'InnovateTech',
          industry: 'Technology',
          location: 'Seattle, WA',
          country: 'United States',
          linkedin: 'https://linkedin.com/in/jameswilson',
          website: null,
          bio: 'Backend systems architect and team leader',
          skills: ['Java', 'Microservices', 'Cloud Architecture', 'Team Leadership'],
          interests: ['Architecture', 'Music', 'Gaming'],
          isVerified: false,
          isPublic: true,
          allowContact: false,
          experienceYears: 7,
          avatar: null,
          lastLogin: '2025-09-18',
          memberSince: '2017-08-30',
          profileViews: 98,
          connections: 67
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...directoryData];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(person =>
        person.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.currentPosition.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply filters
    if (filters.graduationYear) {
      filtered = filtered.filter(person => person.graduationYear.toString() === filters.graduationYear);
    }
    if (filters.department) {
      filtered = filtered.filter(person => person.department.toLowerCase().includes(filters.department.toLowerCase()));
    }
    if (filters.location) {
      filtered = filtered.filter(person => person.location.toLowerCase().includes(filters.location.toLowerCase()));
    }
    if (filters.company) {
      filtered = filtered.filter(person => person.company.toLowerCase().includes(filters.company.toLowerCase()));
    }
    if (filters.industry) {
      filtered = filtered.filter(person => person.industry.toLowerCase().includes(filters.industry.toLowerCase()));
    }
    if (filters.verified) {
      filtered = filtered.filter(person => person.isVerified);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = `${a.firstName} ${a.lastName}`;
          bValue = `${b.firstName} ${b.lastName}`;
          break;
        case 'year':
          aValue = a.graduationYear;
          bValue = b.graduationYear;
          break;
        case 'company':
          aValue = a.company;
          bValue = b.company;
          break;
        case 'location':
          aValue = a.location;
          bValue = b.location;
          break;
        case 'experience':
          aValue = a.experienceYears;
          bValue = b.experienceYears;
          break;
        case 'lastLogin':
          aValue = new Date(a.lastLogin);
          bValue = new Date(b.lastLogin);
          break;
        default:
          aValue = a[sortBy];
          bValue = b[sortBy];
      }

      if (typeof aValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      } else {
        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }
    });

    setFilteredData(filtered);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleExport = async () => {
    try {
      const dataToExport = exportOptions.filterApplied ? filteredData : directoryData;
      console.log('Exporting data:', dataToExport);
      // In a real app, this would generate and download the file
      setExportDialogOpen(false);
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  const handleContact = (person) => {
    if (person.allowContact) {
      // Open messaging dialog or redirect to contact
      console.log('Contacting:', person);
    }
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getExperienceLevel = (years) => {
    if (years < 2) return 'Entry Level';
    if (years < 5) return 'Mid Level';
    if (years < 10) return 'Senior Level';
    return 'Executive Level';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading directory...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`directory-tabpanel-${index}`}
      aria-labelledby={`directory-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  const ProfileCard = ({ person }) => (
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
                  {person.currentPosition}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  <Business sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />
                  {person.company} • {person.industry}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  <School sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />
                  {person.department} • Class of {person.graduationYear}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  <LocationOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />
                  {person.location}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                  <Typography variant="caption" color="textSecondary">
                    <Work sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'text-bottom' }} />
                    {person.experienceYears} years • {getExperienceLevel(person.experienceYears)}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    <Group sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'text-bottom' }} />
                    {person.connections} connections
                  </Typography>
                </Box>

                {person.bio && (
                  <Typography variant="body2" color="textSecondary" sx={{ mt: 1, fontStyle: 'italic' }}>
                    {person.bio.length > 100 ? `${person.bio.substring(0, 100)}...` : person.bio}
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Skills */}
            {person.skills && (
              <Box sx={{ mt: 2, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {person.skills.slice(0, 4).map((skill, index) => (
                  <Chip key={index} label={skill} size="small" variant="outlined" />
                ))}
                {person.skills.length > 4 && (
                  <Chip label={`+${person.skills.length - 4} more`} size="small" variant="outlined" />
                )}
              </Box>
            )}

            {/* Contact Information */}
            <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
              {accessSettings.showEmail && person.email && (
                <Tooltip title={person.email}>
                  <IconButton size="small" href={`mailto:${person.email}`}>
                    <Email />
                  </IconButton>
                </Tooltip>
              )}
              {accessSettings.showPhone && person.phone && (
                <Tooltip title={person.phone}>
                  <IconButton size="small" href={`tel:${person.phone}`}>
                    <Phone />
                  </IconButton>
                </Tooltip>
              )}
              {accessSettings.showLinkedIn && person.linkedin && (
                <Tooltip title="LinkedIn Profile">
                  <IconButton size="small" href={person.linkedin} target="_blank">
                    <LinkedIn />
                  </IconButton>
                </Tooltip>
              )}
              {person.website && (
                <Tooltip title="Website">
                  <IconButton size="small" href={person.website} target="_blank">
                    <Language />
                  </IconButton>
                </Tooltip>
              )}
            </Box>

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
              
              {person.allowContact && accessSettings.allowDirectContact && (
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<Message />}
                  onClick={() => handleContact(person)}
                >
                  Contact
                </Button>
              )}
              
              <Button size="small" startIcon={<PersonAdd />}>
                Connect
              </Button>
              
              <Button size="small" startIcon={<Share />}>
                Share
              </Button>
            </Box>

            {/* Status indicators */}
            <Box sx={{ mt: 1, display: 'flex', gap: 1, alignItems: 'center' }}>
              <Chip 
                label={person.isPublic ? 'Public Profile' : 'Private Profile'} 
                size="small" 
                color={person.isPublic ? 'success' : 'default'}
                icon={person.isPublic ? <Public /> : <Security />}
              />
              <Typography variant="caption" color="textSecondary">
                Last active: {new Date(person.lastLogin).toLocaleDateString()}
              </Typography>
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
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Alumni Directory
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              Discover and connect with alumni across all industries and locations
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<Security />}
              onClick={() => setAccessSettingsOpen(true)}
            >
              Privacy Settings
            </Button>
            <Button
              variant="outlined"
              startIcon={<Download />}
              onClick={() => setExportDialogOpen(true)}
            >
              Export
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Statistics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <PeopleAlt color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="primary">
                {directoryData.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Alumni
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Verified color="success.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="success.main">
                {directoryData.filter(p => p.isVerified).length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Verified Profiles
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Business color="secondary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="secondary">
                {new Set(directoryData.map(p => p.company)).size}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Companies
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <LocationOn color="info.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="info.main">
                {new Set(directoryData.map(p => p.country)).size}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Countries
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              placeholder="Search by name, company, position, location, or field..."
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
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                startIcon={<FilterList />}
                onClick={(e) => setFilterAnchorEl(e.currentTarget)}
              >
                Filter ({Object.values(filters).filter(v => v).length})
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

        {/* Active Filters */}
        {Object.entries(filters).some(([key, value]) => value) && (
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <Typography variant="body2" color="textSecondary">Active filters:</Typography>
            {Object.entries(filters).map(([key, value]) => 
              value ? (
                <Chip
                  key={key}
                  label={`${key}: ${value}`}
                  size="small"
                  onDelete={() => setFilters({ ...filters, [key]: key === 'verified' ? false : '' })}
                />
              ) : null
            )}
            <Button 
              size="small" 
              onClick={() => setFilters({
                graduationYear: '',
                department: '',
                location: '',
                company: '',
                industry: '',
                experienceLevel: '',
                availability: '',
                verified: false
              })}
            >
              Clear All
            </Button>
          </Box>
        )}
      </Paper>

      {/* Results */}
      <Paper elevation={2}>
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6">
            Directory Results ({filteredData.length} of {directoryData.length})
          </Typography>
        </Box>

        <Box sx={{ p: 3 }}>
          {filteredData.length === 0 ? (
            <Alert severity="info">
              No alumni found matching your search criteria. Try adjusting your filters or search terms.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {filteredData.map((person) => (
                <Grid item xs={12} key={person.id}>
                  <ProfileCard person={person} />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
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
            department: '',
            location: '',
            company: '',
            industry: '',
            experienceLevel: '',
            availability: '',
            verified: false
          });
          setFilterAnchorEl(null);
        }}>
          Clear All Filters
        </MenuItemComponent>
      </Menu>

      {/* Sort Menu */}
      <Menu
        anchorEl={sortAnchorEl}
        open={Boolean(sortAnchorEl)}
        onClose={() => setSortAnchorEl(null)}
      >
        <MenuItemComponent onClick={() => { setSortBy('name'); setSortOrder('asc'); setSortAnchorEl(null); }}>
          Name (A-Z)
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('name'); setSortOrder('desc'); setSortAnchorEl(null); }}>
          Name (Z-A)
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('year'); setSortOrder('desc'); setSortAnchorEl(null); }}>
          Graduation Year (Recent)
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('year'); setSortOrder('asc'); setSortAnchorEl(null); }}>
          Graduation Year (Oldest)
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('company'); setSortOrder('asc'); setSortAnchorEl(null); }}>
          Company (A-Z)
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('location'); setSortOrder('asc'); setSortAnchorEl(null); }}>
          Location (A-Z)
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('experience'); setSortOrder('desc'); setSortAnchorEl(null); }}>
          Experience (Most)
        </MenuItemComponent>
        <MenuItemComponent onClick={() => { setSortBy('lastLogin'); setSortOrder('desc'); setSortAnchorEl(null); }}>
          Last Active
        </MenuItemComponent>
      </Menu>

      {/* Advanced Filter Dialog */}
      <Dialog open={filterDialogOpen} onClose={() => setFilterDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Advanced Filters</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Graduation Year"
                type="number"
                value={filters.graduationYear}
                onChange={(e) => setFilters({ ...filters, graduationYear: e.target.value })}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Department"
                value={filters.department}
                onChange={(e) => setFilters({ ...filters, department: e.target.value })}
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
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Industry"
                value={filters.industry}
                onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Experience Level</InputLabel>
                <Select
                  value={filters.experienceLevel}
                  onChange={(e) => setFilters({ ...filters, experienceLevel: e.target.value })}
                  label="Experience Level"
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="entry">Entry Level (0-2 years)</MenuItem>
                  <MenuItem value="mid">Mid Level (2-5 years)</MenuItem>
                  <MenuItem value="senior">Senior Level (5-10 years)</MenuItem>
                  <MenuItem value="executive">Executive Level (10+ years)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={filters.verified}
                    onChange={(e) => setFilters({ ...filters, verified: e.target.checked })}
                  />
                }
                label="Verified profiles only"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFilterDialogOpen(false)}>Cancel</Button>
          <Button onClick={() => {
            setFilters({
              graduationYear: '',
              department: '',
              location: '',
              company: '',
              industry: '',
              experienceLevel: '',
              availability: '',
              verified: false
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
                    {selectedProfile.currentPosition} at {selectedProfile.company}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Professional Information</Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText primary="Position" secondary={selectedProfile.currentPosition} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Company" secondary={selectedProfile.company} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Industry" secondary={selectedProfile.industry} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Experience" secondary={`${selectedProfile.experienceYears} years`} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Location" secondary={selectedProfile.location} />
                    </ListItem>
                  </List>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Academic Information</Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText primary="Department" secondary={selectedProfile.department} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Degree" secondary={selectedProfile.degree} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Graduation Year" secondary={selectedProfile.graduationYear} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Member Since" secondary={new Date(selectedProfile.memberSince).toLocaleDateString()} />
                    </ListItem>
                  </List>
                </Grid>

                {selectedProfile.bio && (
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>About</Typography>
                    <Typography variant="body1" paragraph>
                      {selectedProfile.bio}
                    </Typography>
                  </Grid>
                )}

                {selectedProfile.skills && (
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Skills</Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {selectedProfile.skills.map((skill, index) => (
                        <Chip key={index} label={skill} color="primary" variant="outlined" />
                      ))}
                    </Box>
                  </Grid>
                )}

                {selectedProfile.interests && (
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>Interests</Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {selectedProfile.interests.map((interest, index) => (
                        <Chip key={index} label={interest} color="secondary" variant="outlined" />
                      ))}
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>Profile Statistics</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" color="primary">{selectedProfile.profileViews}</Typography>
                        <Typography variant="caption" color="textSecondary">Profile Views</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" color="secondary">{selectedProfile.connections}</Typography>
                        <Typography variant="caption" color="textSecondary">Connections</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={4}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" color="success.main">
                          {new Date().getFullYear() - new Date(selectedProfile.memberSince).getFullYear()}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">Years Member</Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setProfileDialogOpen(false)}>Close</Button>
              <Button startIcon={<Share />}>Share Profile</Button>
              {selectedProfile.allowContact && (
                <Button startIcon={<Message />} onClick={() => handleContact(selectedProfile)}>
                  Send Message
                </Button>
              )}
              <Button variant="contained" startIcon={<PersonAdd />}>
                Connect
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={exportDialogOpen} onClose={() => setExportDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Export Directory Data</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Export Format</InputLabel>
                <Select
                  value={exportOptions.format}
                  onChange={(e) => setExportOptions({ ...exportOptions, format: e.target.value })}
                  label="Export Format"
                >
                  <MenuItem value="csv">CSV</MenuItem>
                  <MenuItem value="excel">Excel</MenuItem>
                  <MenuItem value="pdf">PDF</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={exportOptions.includeContacts}
                    onChange={(e) => setExportOptions({ ...exportOptions, includeContacts: e.target.checked })}
                  />
                }
                label="Include contact information"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={exportOptions.includeProfiles}
                    onChange={(e) => setExportOptions({ ...exportOptions, includeProfiles: e.target.checked })}
                  />
                }
                label="Include detailed profiles"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={exportOptions.filterApplied}
                    onChange={(e) => setExportOptions({ ...exportOptions, filterApplied: e.target.checked })}
                  />
                }
                label="Apply current filters"
              />
            </Grid>
          </Grid>
          <Alert severity="info" sx={{ mt: 2 }}>
            Exported data will respect privacy settings and only include information that users have made public.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExportDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<CloudDownload />} onClick={handleExport}>
            Export Data
          </Button>
        </DialogActions>
      </Dialog>

      {/* Access Settings Dialog */}
      <Dialog open={accessSettingsOpen} onClose={() => setAccessSettingsOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Directory Privacy Settings</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
            Control what information is visible when browsing the directory
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={accessSettings.showEmail}
                    onChange={(e) => setAccessSettings({ ...accessSettings, showEmail: e.target.checked })}
                  />
                }
                label="Show email addresses"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={accessSettings.showPhone}
                    onChange={(e) => setAccessSettings({ ...accessSettings, showPhone: e.target.checked })}
                  />
                }
                label="Show phone numbers"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={accessSettings.showLinkedIn}
                    onChange={(e) => setAccessSettings({ ...accessSettings, showLinkedIn: e.target.checked })}
                  />
                }
                label="Show LinkedIn profiles"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={accessSettings.showDetailedProfile}
                    onChange={(e) => setAccessSettings({ ...accessSettings, showDetailedProfile: e.target.checked })}
                  />
                }
                label="Show detailed profiles"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={accessSettings.allowDirectContact}
                    onChange={(e) => setAccessSettings({ ...accessSettings, allowDirectContact: e.target.checked })}
                  />
                }
                label="Allow direct messaging"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={accessSettings.showInSearch}
                    onChange={(e) => setAccessSettings({ ...accessSettings, showInSearch: e.target.checked })}
                  />
                }
                label="Appear in search results"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAccessSettingsOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setAccessSettingsOpen(false)}>
            Save Settings
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default DirectoryAccess;