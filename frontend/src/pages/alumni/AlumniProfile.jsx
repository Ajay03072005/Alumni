import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Avatar,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Alert,
  Tabs,
  Tab
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  Add,
  Delete,
  Work,
  School,
  Star,
  Language,
  LinkedIn,
  Twitter,
  GitHub,
  LocationOn,
  Email,
  Phone,
  Business,
  EmojiEvents,
  CloudUpload,
  Visibility,
  VisibilityOff
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AlumniProfile = () => {
  const { user, updateUser } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    // Basic Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    profilePicture: '',
    bio: '',
    
    // Professional Info
    currentPosition: '',
    company: '',
    industry: '',
    experience: '',
    skills: [],
    
    // Education
    degree: '',
    major: '',
    graduationYear: '',
    gpa: '',
    
    // Social Links
    linkedinUrl: '',
    twitterUrl: '',
    githubUrl: '',
    personalWebsite: '',
    
    // Achievements
    achievements: [],
    certifications: [],
    publications: [],
    
    // Privacy Settings
    profileVisibility: 'public',
    showEmail: true,
    showPhone: false,
    mentorshipAvailable: true,
    
    // Career History
    workHistory: [],
    education: []
  });
  
  const [newSkill, setNewSkill] = useState('');
  const [newAchievement, setNewAchievement] = useState('');
  const [workDialogOpen, setWorkDialogOpen] = useState(false);
  const [educationDialogOpen, setEducationDialogOpen] = useState(false);
  const [newWorkEntry, setNewWorkEntry] = useState({
    position: '',
    company: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  });
  const [newEducationEntry, setNewEducationEntry] = useState({
    institution: '',
    degree: '',
    major: '',
    startDate: '',
    endDate: '',
    gpa: ''
  });

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    setLoading(true);
    try {
      const response = await api.get('/alumni/profile');
      setProfileData({ ...profileData, ...response.data });
    } catch (error) {
      console.error('Error fetching profile data:', error);
      // Set default data from user context
      setProfileData({
        ...profileData,
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        currentPosition: 'Senior Software Engineer',
        company: 'TechCorp Inc.',
        industry: 'Technology',
        location: 'San Francisco, CA',
        graduationYear: '2018',
        degree: 'Bachelor of Science',
        major: 'Computer Science',
        bio: 'Passionate software engineer with expertise in full-stack development and team leadership.',
        skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker'],
        achievements: ['Employee of the Year 2024', 'Tech Innovation Award', 'Published Research Paper'],
        workHistory: [
          {
            position: 'Senior Software Engineer',
            company: 'TechCorp Inc.',
            startDate: '2022-01',
            endDate: '',
            current: true,
            description: 'Leading development of scalable web applications'
          },
          {
            position: 'Software Engineer',
            company: 'StartupXYZ',
            startDate: '2019-06',
            endDate: '2021-12',
            current: false,
            description: 'Built microservices architecture and mentored junior developers'
          }
        ],
        education: [
          {
            institution: 'University Name',
            degree: 'Bachelor of Science',
            major: 'Computer Science',
            startDate: '2014-09',
            endDate: '2018-05',
            gpa: '3.8'
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      await api.put('/alumni/profile', profileData);
      updateUser({ ...user, ...profileData });
      setEditMode(false);
      // Show success message
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleInputChange = (field, value) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setProfileData({
        ...profileData,
        skills: [...profileData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleAddAchievement = () => {
    if (newAchievement.trim()) {
      setProfileData({
        ...profileData,
        achievements: [...profileData.achievements, newAchievement.trim()]
      });
      setNewAchievement('');
    }
  };

  const handleRemoveAchievement = (achievementToRemove) => {
    setProfileData({
      ...profileData,
      achievements: profileData.achievements.filter(achievement => achievement !== achievementToRemove)
    });
  };

  const handleAddWorkEntry = () => {
    setProfileData({
      ...profileData,
      workHistory: [...profileData.workHistory, newWorkEntry]
    });
    setNewWorkEntry({
      position: '',
      company: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    });
    setWorkDialogOpen(false);
  };

  const handleAddEducationEntry = () => {
    setProfileData({
      ...profileData,
      education: [...profileData.education, newEducationEntry]
    });
    setNewEducationEntry({
      institution: '',
      degree: '',
      major: '',
      startDate: '',
      endDate: '',
      gpa: ''
    });
    setEducationDialogOpen(false);
  };

  const calculateProfileCompletion = () => {
    const fields = [
      profileData.firstName,
      profileData.lastName,
      profileData.email,
      profileData.currentPosition,
      profileData.company,
      profileData.bio,
      profileData.skills.length > 0,
      profileData.workHistory.length > 0,
      profileData.education.length > 0
    ];
    const completedFields = fields.filter(field => field).length;
    return Math.round((completedFields / fields.length) * 100);
  };

  if (loading && !profileData.firstName) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading profile...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Avatar
              sx={{ width: 100, height: 100 }}
              src={profileData.profilePicture}
            >
              {profileData.firstName?.[0]}
            </Avatar>
          </Grid>
          <Grid item xs>
            <Typography variant="h4" gutterBottom>
              {profileData.firstName} {profileData.lastName}
            </Typography>
            <Typography variant="h6" color="textSecondary" gutterBottom>
              {profileData.currentPosition} at {profileData.company}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <Chip icon={<LocationOn />} label={profileData.location} />
              <Chip icon={<School />} label={`Class of ${profileData.graduationYear}`} />
              <Chip icon={<Business />} label={profileData.industry} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="body2">
                Profile Completion: {calculateProfileCompletion()}%
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={calculateProfileCompletion()} 
                sx={{ width: 200, height: 8, borderRadius: 4 }}
              />
            </Box>
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {editMode ? (
                <>
                  <Button
                    variant="contained"
                    startIcon={<Save />}
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    Save Changes
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={() => setEditMode(false)}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  onClick={() => setEditMode(true)}
                >
                  Edit Profile
                </Button>
              )}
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
          <Tab label="Basic Information" />
          <Tab label="Professional" />
          <Tab label="Education & Skills" />
          <Tab label="Privacy Settings" />
        </Tabs>

        {/* Basic Information Tab */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="First Name"
                value={profileData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={profileData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                value={profileData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone"
                value={profileData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Location"
                value={profileData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Bio"
                value={profileData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                disabled={!editMode}
                margin="normal"
                placeholder="Tell others about yourself, your experience, and what you're passionate about..."
              />
            </Grid>
            
            {/* Social Links */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Social Links
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="LinkedIn URL"
                value={profileData.linkedinUrl}
                onChange={(e) => handleInputChange('linkedinUrl', e.target.value)}
                disabled={!editMode}
                margin="normal"
                InputProps={{
                  startAdornment: <LinkedIn sx={{ mr: 1, color: 'action.disabled' }} />
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Personal Website"
                value={profileData.personalWebsite}
                onChange={(e) => handleInputChange('personalWebsite', e.target.value)}
                disabled={!editMode}
                margin="normal"
                InputProps={{
                  startAdornment: <Language sx={{ mr: 1, color: 'action.disabled' }} />
                }}
              />
            </Grid>
          </Grid>
        </TabPanel>

        {/* Professional Tab */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Current Position"
                value={profileData.currentPosition}
                onChange={(e) => handleInputChange('currentPosition', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Company"
                value={profileData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth margin="normal" disabled={!editMode}>
                <InputLabel>Industry</InputLabel>
                <Select
                  value={profileData.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                  label="Industry"
                >
                  <MenuItem value="Technology">Technology</MenuItem>
                  <MenuItem value="Finance">Finance</MenuItem>
                  <MenuItem value="Healthcare">Healthcare</MenuItem>
                  <MenuItem value="Education">Education</MenuItem>
                  <MenuItem value="Manufacturing">Manufacturing</MenuItem>
                  <MenuItem value="Consulting">Consulting</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Years of Experience"
                type="number"
                value={profileData.experience}
                onChange={(e) => handleInputChange('experience', e.target.value)}
                disabled={!editMode}
                margin="normal"
              />
            </Grid>

            {/* Work History */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
                <Typography variant="h6">Work History</Typography>
                {editMode && (
                  <Button
                    startIcon={<Add />}
                    onClick={() => setWorkDialogOpen(true)}
                  >
                    Add Experience
                  </Button>
                )}
              </Box>
              <List>
                {profileData.workHistory.map((work, index) => (
                  <ListItem key={index} divider>
                    <ListItemIcon>
                      <Work />
                    </ListItemIcon>
                    <ListItemText
                      primary={`${work.position} at ${work.company}`}
                      secondary={
                        <Box>
                          <Typography variant="body2">
                            {work.startDate} - {work.current ? 'Present' : work.endDate}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {work.description}
                          </Typography>
                        </Box>
                      }
                    />
                    {editMode && (
                      <IconButton>
                        <Delete />
                      </IconButton>
                    )}
                  </ListItem>
                ))}
              </List>
            </Grid>

            {/* Achievements */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                <Typography variant="h6">Achievements</Typography>
                {editMode && (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      size="small"
                      placeholder="Add achievement"
                      value={newAchievement}
                      onChange={(e) => setNewAchievement(e.target.value)}
                    />
                    <Button
                      size="small"
                      startIcon={<Add />}
                      onClick={handleAddAchievement}
                    >
                      Add
                    </Button>
                  </Box>
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                {profileData.achievements.map((achievement, index) => (
                  <Chip
                    key={index}
                    icon={<EmojiEvents />}
                    label={achievement}
                    onDelete={editMode ? () => handleRemoveAchievement(achievement) : undefined}
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Education & Skills Tab */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3}>
            {/* Skills */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Typography variant="h6">Skills</Typography>
                {editMode && (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      size="small"
                      placeholder="Add skill"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                    />
                    <Button
                      size="small"
                      startIcon={<Add />}
                      onClick={handleAddSkill}
                    >
                      Add
                    </Button>
                  </Box>
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {profileData.skills.map((skill, index) => (
                  <Chip
                    key={index}
                    label={skill}
                    onDelete={editMode ? () => handleRemoveSkill(skill) : undefined}
                    color="secondary"
                    variant="outlined"
                  />
                ))}
              </Box>
            </Grid>

            {/* Education */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 3 }}>
                <Typography variant="h6">Education</Typography>
                {editMode && (
                  <Button
                    startIcon={<Add />}
                    onClick={() => setEducationDialogOpen(true)}
                  >
                    Add Education
                  </Button>
                )}
              </Box>
              <List>
                {profileData.education.map((edu, index) => (
                  <ListItem key={index} divider>
                    <ListItemIcon>
                      <School />
                    </ListItemIcon>
                    <ListItemText
                      primary={`${edu.degree} in ${edu.major}`}
                      secondary={
                        <Box>
                          <Typography variant="body2">
                            {edu.institution}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {edu.startDate} - {edu.endDate} • GPA: {edu.gpa}
                          </Typography>
                        </Box>
                      }
                    />
                    {editMode && (
                      <IconButton>
                        <Delete />
                      </IconButton>
                    )}
                  </ListItem>
                ))}
              </List>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Privacy Settings Tab */}
        <TabPanel value={tabValue} index={3}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Profile Visibility
              </Typography>
              <FormControl fullWidth margin="normal">
                <InputLabel>Profile Visibility</InputLabel>
                <Select
                  value={profileData.profileVisibility}
                  onChange={(e) => handleInputChange('profileVisibility', e.target.value)}
                  label="Profile Visibility"
                >
                  <MenuItem value="public">Public - Visible to everyone</MenuItem>
                  <MenuItem value="university">University Only - Visible to alumni and students</MenuItem>
                  <MenuItem value="connections">Connections Only - Visible to your connections</MenuItem>
                  <MenuItem value="private">Private - Only visible to you</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Contact Information Visibility
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={profileData.showEmail}
                    onChange={(e) => handleInputChange('showEmail', e.target.checked)}
                  />
                }
                label="Show email address in profile"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={profileData.showPhone}
                    onChange={(e) => handleInputChange('showPhone', e.target.checked)}
                  />
                }
                label="Show phone number in profile"
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Mentorship Settings
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={profileData.mentorshipAvailable}
                    onChange={(e) => handleInputChange('mentorshipAvailable', e.target.checked)}
                  />
                }
                label="Available for mentorship"
              />
              {profileData.mentorshipAvailable && (
                <Alert severity="info" sx={{ mt: 1 }}>
                  Your profile will be shown to students looking for mentors in your field.
                </Alert>
              )}
            </Grid>
          </Grid>
        </TabPanel>
      </Paper>

      {/* Work Experience Dialog */}
      <Dialog open={workDialogOpen} onClose={() => setWorkDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Work Experience</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Position"
                value={newWorkEntry.position}
                onChange={(e) => setNewWorkEntry({ ...newWorkEntry, position: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Company"
                value={newWorkEntry.company}
                onChange={(e) => setNewWorkEntry({ ...newWorkEntry, company: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Start Date"
                type="month"
                value={newWorkEntry.startDate}
                onChange={(e) => setNewWorkEntry({ ...newWorkEntry, startDate: e.target.value })}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="End Date"
                type="month"
                value={newWorkEntry.endDate}
                onChange={(e) => setNewWorkEntry({ ...newWorkEntry, endDate: e.target.value })}
                margin="normal"
                disabled={newWorkEntry.current}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={newWorkEntry.current}
                    onChange={(e) => setNewWorkEntry({ ...newWorkEntry, current: e.target.checked })}
                  />
                }
                label="I currently work here"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description"
                value={newWorkEntry.description}
                onChange={(e) => setNewWorkEntry({ ...newWorkEntry, description: e.target.value })}
                margin="normal"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setWorkDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddWorkEntry}>
            Add Experience
          </Button>
        </DialogActions>
      </Dialog>

      {/* Education Dialog */}
      <Dialog open={educationDialogOpen} onClose={() => setEducationDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Education</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Institution"
                value={newEducationEntry.institution}
                onChange={(e) => setNewEducationEntry({ ...newEducationEntry, institution: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Degree"
                value={newEducationEntry.degree}
                onChange={(e) => setNewEducationEntry({ ...newEducationEntry, degree: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Major"
                value={newEducationEntry.major}
                onChange={(e) => setNewEducationEntry({ ...newEducationEntry, major: e.target.value })}
                margin="normal"
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                label="Start Date"
                type="month"
                value={newEducationEntry.startDate}
                onChange={(e) => setNewEducationEntry({ ...newEducationEntry, startDate: e.target.value })}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                label="End Date"
                type="month"
                value={newEducationEntry.endDate}
                onChange={(e) => setNewEducationEntry({ ...newEducationEntry, endDate: e.target.value })}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                label="GPA"
                type="number"
                step="0.1"
                inputProps={{ min: 0, max: 4 }}
                value={newEducationEntry.gpa}
                onChange={(e) => setNewEducationEntry({ ...newEducationEntry, gpa: e.target.value })}
                margin="normal"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEducationDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddEducationEntry}>
            Add Education
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AlumniProfile;