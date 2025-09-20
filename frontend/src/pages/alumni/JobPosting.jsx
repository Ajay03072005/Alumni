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
  StepLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Add,
  Work,
  Edit,
  Delete,
  Visibility,
  Share,
  People,
  LocationOn,
  AttachMoney,
  CheckCircle,
  Cancel,
  Send,
  Business,
  School,
  ExpandMore,
  Download,
  Star,
  Schedule,
  Assessment
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const JobPosting = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [jobPostings, setJobPostings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createJobDialogOpen, setCreateJobDialogOpen] = useState(false);
  const [jobDetailsDialogOpen, setJobDetailsDialogOpen] = useState(false);
  const [applicationsDialogOpen, setApplicationsDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    department: '',
    description: '',
    requirements: [],
    responsibilities: [],
    location: '',
    locationType: 'onsite', // onsite, remote, hybrid
    jobType: 'full-time', // full-time, part-time, internship, contract
    experienceLevel: 'entry-level',
    salaryType: 'range', // range, fixed, negotiable
    salaryMin: '',
    salaryMax: '',
    salaryFixed: '',
    benefits: [],
    skills: [],
    applicationDeadline: '',
    contactEmail: '',
    applicationUrl: '',
    isActive: true,
    isUrgent: false,
    applicationInstructions: '',
    companyInfo: '',
    tags: []
  });

  const [newRequirement, setNewRequirement] = useState('');
  const [newResponsibility, setNewResponsibility] = useState('');
  const [newBenefit, setNewBenefit] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [newTag, setNewTag] = useState('');

  const jobSteps = ['Basic Information', 'Job Details', 'Requirements & Benefits', 'Application Settings'];

  useEffect(() => {
    fetchJobPostings();
  }, []);

  const fetchJobPostings = async () => {
    try {
      const response = await api.get('/alumni/job-postings');
      setJobPostings(response.data);
    } catch (error) {
      console.error('Error fetching job postings:', error);
      // Set mock data for demonstration
      setJobPostings([
        {
          id: 1,
          title: 'Senior Software Engineer',
          company: 'TechCorp Inc.',
          location: 'San Francisco, CA',
          locationType: 'hybrid',
          jobType: 'full-time',
          experienceLevel: 'senior-level',
          salaryRange: '$120k - $160k',
          applications: 24,
          views: 187,
          status: 'active',
          postedDate: '2025-09-15',
          deadline: '2025-10-15',
          isUrgent: false,
          description: 'We are looking for a senior software engineer to join our dynamic team...'
        },
        {
          id: 2,
          title: 'Product Manager',
          company: 'StartupXYZ',
          location: 'Remote',
          locationType: 'remote',
          jobType: 'full-time',
          experienceLevel: 'mid-level',
          salaryRange: '$90k - $120k',
          applications: 18,
          views: 142,
          status: 'active',
          postedDate: '2025-09-10',
          deadline: '2025-10-10',
          isUrgent: true,
          description: 'Join our product team to drive innovation and deliver exceptional user experiences...'
        },
        {
          id: 3,
          title: 'Data Science Intern',
          company: 'DataCorp',
          location: 'New York, NY',
          locationType: 'onsite',
          jobType: 'internship',
          experienceLevel: 'entry-level',
          salaryRange: '$25 - $30/hour',
          applications: 45,
          views: 312,
          status: 'closed',
          postedDate: '2025-08-20',
          deadline: '2025-09-20',
          isUrgent: false,
          description: 'Summer internship opportunity for students interested in data science and analytics...'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCreateJob = async () => {
    try {
      await api.post('/alumni/job-postings', newJob);
      setJobPostings([...jobPostings, { 
        ...newJob, 
        id: Date.now(), 
        applications: 0, 
        views: 0, 
        status: 'active',
        postedDate: new Date().toISOString().split('T')[0]
      }]);
      setCreateJobDialogOpen(false);
      resetNewJob();
    } catch (error) {
      console.error('Error creating job posting:', error);
    }
  };

  const resetNewJob = () => {
    setNewJob({
      title: '',
      company: '',
      department: '',
      description: '',
      requirements: [],
      responsibilities: [],
      location: '',
      locationType: 'onsite',
      jobType: 'full-time',
      experienceLevel: 'entry-level',
      salaryType: 'range',
      salaryMin: '',
      salaryMax: '',
      salaryFixed: '',
      benefits: [],
      skills: [],
      applicationDeadline: '',
      contactEmail: '',
      applicationUrl: '',
      isActive: true,
      isUrgent: false,
      applicationInstructions: '',
      companyInfo: '',
      tags: []
    });
    setActiveStep(0);
  };

  const handleInputChange = (field, value) => {
    setNewJob({ ...newJob, [field]: value });
  };

  const handleAddItem = (field, item, setValue) => {
    if (item.trim()) {
      setNewJob({ ...newJob, [field]: [...newJob[field], item.trim()] });
      setValue('');
    }
  };

  const handleRemoveItem = (field, itemToRemove) => {
    setNewJob({
      ...newJob,
      [field]: newJob[field].filter(item => item !== itemToRemove)
    });
  };

  const getJobTypeColor = (jobType) => {
    const colors = {
      'full-time': 'primary',
      'part-time': 'secondary',
      'internship': 'info',
      'contract': 'warning'
    };
    return colors[jobType] || 'default';
  };

  const getLocationTypeIcon = (locationType) => {
    if (locationType === 'remote') return '🌐';
    if (locationType === 'hybrid') return '🔄';
    return '🏢';
  };

  const getStatusColor = (status) => {
    const colors = {
      'active': 'success',
      'paused': 'warning',
      'closed': 'error'
    };
    return colors[status] || 'default';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading job postings...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`job-tabpanel-${index}`}
      aria-labelledby={`job-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  const activeJobs = jobPostings.filter(job => job.status === 'active');
  const closedJobs = jobPostings.filter(job => job.status === 'closed');

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Job Postings
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              Post job opportunities and connect with talented students and alumni
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => setCreateJobDialogOpen(true)}
          >
            Post New Job
          </Button>
        </Box>
      </Paper>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Work color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="primary">
                {jobPostings.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Postings
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <People color="secondary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="secondary">
                {jobPostings.reduce((sum, job) => sum + (job.applications || 0), 0)}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Applications
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle color="success.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="success.main">
                {activeJobs.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Active Jobs
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Visibility color="info.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="info.main">
                {jobPostings.reduce((sum, job) => sum + (job.views || 0), 0)}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total Views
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
          <Tab label={`All Jobs (${jobPostings.length})`} />
          <Tab label={`Active (${activeJobs.length})`} />
          <Tab label={`Closed (${closedJobs.length})`} />
        </Tabs>

        {/* All Jobs Tab */}
        <TabPanel value={tabValue} index={0}>
          {jobPostings.length === 0 ? (
            <Alert severity="info">
              No job postings yet. Create your first job posting to start attracting talent!
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {jobPostings.map((job) => (
                <Grid item xs={12} key={job.id}>
                  <Card elevation={1} sx={{ mb: 2 }}>
                    <CardContent>
                      <Grid container spacing={3} alignItems="center">
                        <Grid item xs={12} md={8}>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                            <Avatar sx={{ bgcolor: 'primary.main', mt: 0.5 }}>
                              <Work />
                            </Avatar>
                            <Box sx={{ flexGrow: 1 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Typography variant="h6" component="h3">
                                  {job.title}
                                </Typography>
                                {job.isUrgent && (
                                  <Chip label="Urgent" size="small" color="error" />
                                )}
                                <Chip 
                                  label={job.status} 
                                  size="small" 
                                  color={getStatusColor(job.status)}
                                />
                              </Box>
                              
                              <Typography variant="subtitle1" color="textSecondary" gutterBottom>
                                {job.company}
                              </Typography>

                              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                                <Chip 
                                  icon={<Work />}
                                  label={job.jobType.replace('-', ' ')} 
                                  size="small" 
                                  color={getJobTypeColor(job.jobType)}
                                />
                                <Chip 
                                  icon={<LocationOn />}
                                  label={`${getLocationTypeIcon(job.locationType)} ${job.location}`}
                                  size="small" 
                                  variant="outlined" 
                                />
                                <Chip 
                                  icon={<AttachMoney />}
                                  label={job.salaryRange} 
                                  size="small" 
                                  variant="outlined" 
                                />
                                <Chip 
                                  icon={<Star />}
                                  label={job.experienceLevel.replace('-', ' ')} 
                                  size="small" 
                                  variant="outlined" 
                                />
                              </Box>

                              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                                {job.description?.substring(0, 150)}...
                              </Typography>

                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="caption" color="textSecondary">
                                  Posted: {new Date(job.postedDate).toLocaleDateString()}
                                  {job.deadline && ` • Deadline: ${new Date(job.deadline).toLocaleDateString()}`}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </Grid>
                        
                        <Grid item xs={12} md={4}>
                          <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                            <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', md: 'flex-end' }, gap: 2, mb: 2 }}>
                              <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h5" color="primary">
                                  {job.applications}
                                </Typography>
                                <Typography variant="caption" color="textSecondary">
                                  Applications
                                </Typography>
                              </Box>
                              <Box sx={{ textAlign: 'center' }}>
                                <Typography variant="h5" color="secondary">
                                  {job.views}
                                </Typography>
                                <Typography variant="caption" color="textSecondary">
                                  Views
                                </Typography>
                              </Box>
                            </Box>
                            
                            <Box sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'flex-start', md: 'flex-end' }, flexWrap: 'wrap' }}>
                              <Button
                                size="small"
                                startIcon={<Visibility />}
                                onClick={() => {
                                  setSelectedJob(job);
                                  setJobDetailsDialogOpen(true);
                                }}
                              >
                                Details
                              </Button>
                              <Button
                                size="small"
                                startIcon={<People />}
                                onClick={() => {
                                  setSelectedJob(job);
                                  setApplicationsDialogOpen(true);
                                }}
                              >
                                Applications ({job.applications})
                              </Button>
                              <Button size="small" startIcon={<Edit />}>
                                Edit
                              </Button>
                              <Button size="small" startIcon={<Assessment />}>
                                Analytics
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

        {/* Active Jobs Tab */}
        <TabPanel value={tabValue} index={1}>
          {activeJobs.length === 0 ? (
            <Alert severity="info">
              No active job postings. Create a new job posting to start recruiting!
            </Alert>
          ) : (
            <List>
              {activeJobs.map((job, index) => (
                <React.Fragment key={job.id}>
                  <ListItem>
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: 'success.main' }}>
                        <Work />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {job.title}
                          {job.isUrgent && <Chip label="Urgent" size="small" color="error" />}
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {job.company} • {job.location} • {job.applications} applications
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Deadline: {job.deadline ? new Date(job.deadline).toLocaleDateString() : 'No deadline'}
                          </Typography>
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <IconButton onClick={() => {
                        setSelectedJob(job);
                        setApplicationsDialogOpen(true);
                      }}>
                        <People />
                      </IconButton>
                      <IconButton>
                        <Edit />
                      </IconButton>
                      <IconButton>
                        <Share />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < activeJobs.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>

        {/* Closed Jobs Tab */}
        <TabPanel value={tabValue} index={2}>
          {closedJobs.length === 0 ? (
            <Alert severity="info">
              No closed job postings.
            </Alert>
          ) : (
            <List>
              {closedJobs.map((job, index) => (
                <React.Fragment key={job.id}>
                  <ListItem>
                    <ListItemIcon>
                      <Avatar sx={{ bgcolor: 'grey.500' }}>
                        <Work />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={job.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {job.company} • {job.applications} total applications
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Closed: {new Date(job.deadline).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <Button size="small" startIcon={<Assessment />}>
                        View Report
                      </Button>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < closedJobs.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>
      </Paper>

      {/* Create Job Dialog */}
      <Dialog open={createJobDialogOpen} onClose={() => setCreateJobDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Post New Job</DialogTitle>
        <DialogContent>
          <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
            {jobSteps.map((label) => (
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
                  label="Job Title"
                  value={newJob.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Company"
                  value={newJob.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Department"
                  value={newJob.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Job Description"
                  value={newJob.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>Job Type</InputLabel>
                  <Select
                    value={newJob.jobType}
                    onChange={(e) => handleInputChange('jobType', e.target.value)}
                    label="Job Type"
                  >
                    <MenuItem value="full-time">Full-time</MenuItem>
                    <MenuItem value="part-time">Part-time</MenuItem>
                    <MenuItem value="internship">Internship</MenuItem>
                    <MenuItem value="contract">Contract</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>Experience Level</InputLabel>
                  <Select
                    value={newJob.experienceLevel}
                    onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
                    label="Experience Level"
                  >
                    <MenuItem value="entry-level">Entry Level</MenuItem>
                    <MenuItem value="mid-level">Mid Level</MenuItem>
                    <MenuItem value="senior-level">Senior Level</MenuItem>
                    <MenuItem value="executive">Executive</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          )}

          {/* Step 2: Job Details */}
          {activeStep === 1 && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Location Type</InputLabel>
                  <Select
                    value={newJob.locationType}
                    onChange={(e) => handleInputChange('locationType', e.target.value)}
                    label="Location Type"
                  >
                    <MenuItem value="onsite">On-site</MenuItem>
                    <MenuItem value="remote">Remote</MenuItem>
                    <MenuItem value="hybrid">Hybrid</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Location"
                  value={newJob.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              
              {/* Salary Information */}
              <Grid item xs={12}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Salary Type</InputLabel>
                  <Select
                    value={newJob.salaryType}
                    onChange={(e) => handleInputChange('salaryType', e.target.value)}
                    label="Salary Type"
                  >
                    <MenuItem value="range">Salary Range</MenuItem>
                    <MenuItem value="fixed">Fixed Salary</MenuItem>
                    <MenuItem value="negotiable">Negotiable</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              {newJob.salaryType === 'range' && (
                <>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Minimum Salary"
                      type="number"
                      value={newJob.salaryMin}
                      onChange={(e) => handleInputChange('salaryMin', e.target.value)}
                      margin="normal"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Maximum Salary"
                      type="number"
                      value={newJob.salaryMax}
                      onChange={(e) => handleInputChange('salaryMax', e.target.value)}
                      margin="normal"
                    />
                  </Grid>
                </>
              )}
              
              {newJob.salaryType === 'fixed' && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Salary Amount"
                    type="number"
                    value={newJob.salaryFixed}
                    onChange={(e) => handleInputChange('salaryFixed', e.target.value)}
                    margin="normal"
                  />
                </Grid>
              )}

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Application Deadline"
                  type="date"
                  value={newJob.applicationDeadline}
                  onChange={(e) => handleInputChange('applicationDeadline', e.target.value)}
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>
          )}

          {/* Step 3: Requirements & Benefits */}
          {activeStep === 2 && (
            <Grid container spacing={2}>
              {/* Requirements */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Job Requirements
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    fullWidth
                    label="Add Requirement"
                    value={newRequirement}
                    onChange={(e) => setNewRequirement(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddItem('requirements', newRequirement, setNewRequirement)}
                  />
                  <Button 
                    onClick={() => handleAddItem('requirements', newRequirement, setNewRequirement)}
                    startIcon={<Add />}
                  >
                    Add
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {newJob.requirements.map((req, index) => (
                    <Chip
                      key={index}
                      label={req}
                      onDelete={() => handleRemoveItem('requirements', req)}
                      size="small"
                    />
                  ))}
                </Box>
              </Grid>

              {/* Responsibilities */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
                  Key Responsibilities
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    fullWidth
                    label="Add Responsibility"
                    value={newResponsibility}
                    onChange={(e) => setNewResponsibility(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddItem('responsibilities', newResponsibility, setNewResponsibility)}
                  />
                  <Button 
                    onClick={() => handleAddItem('responsibilities', newResponsibility, setNewResponsibility)}
                    startIcon={<Add />}
                  >
                    Add
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {newJob.responsibilities.map((resp, index) => (
                    <Chip
                      key={index}
                      label={resp}
                      onDelete={() => handleRemoveItem('responsibilities', resp)}
                      size="small"
                      color="secondary"
                    />
                  ))}
                </Box>
              </Grid>

              {/* Skills */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
                  Required Skills
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    fullWidth
                    label="Add Skill"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddItem('skills', newSkill, setNewSkill)}
                  />
                  <Button 
                    onClick={() => handleAddItem('skills', newSkill, setNewSkill)}
                    startIcon={<Add />}
                  >
                    Add
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {newJob.skills.map((skill, index) => (
                    <Chip
                      key={index}
                      label={skill}
                      onDelete={() => handleRemoveItem('skills', skill)}
                      size="small"
                      color="info"
                    />
                  ))}
                </Box>
              </Grid>

              {/* Benefits */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
                  Benefits
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    fullWidth
                    label="Add Benefit"
                    value={newBenefit}
                    onChange={(e) => setNewBenefit(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddItem('benefits', newBenefit, setNewBenefit)}
                  />
                  <Button 
                    onClick={() => handleAddItem('benefits', newBenefit, setNewBenefit)}
                    startIcon={<Add />}
                  >
                    Add
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {newJob.benefits.map((benefit, index) => (
                    <Chip
                      key={index}
                      label={benefit}
                      onDelete={() => handleRemoveItem('benefits', benefit)}
                      size="small"
                      color="success"
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          )}

          {/* Step 4: Application Settings */}
          {activeStep === 3 && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Contact Email"
                  type="email"
                  value={newJob.contactEmail}
                  onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Application URL (Optional)"
                  value={newJob.applicationUrl}
                  onChange={(e) => handleInputChange('applicationUrl', e.target.value)}
                  margin="normal"
                  placeholder="External application link"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Application Instructions"
                  value={newJob.applicationInstructions}
                  onChange={(e) => handleInputChange('applicationInstructions', e.target.value)}
                  margin="normal"
                  placeholder="How should candidates apply? What should they include?"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Company Information"
                  value={newJob.companyInfo}
                  onChange={(e) => handleInputChange('companyInfo', e.target.value)}
                  margin="normal"
                  placeholder="Brief description of your company"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={newJob.isUrgent}
                      onChange={(e) => handleInputChange('isUrgent', e.target.checked)}
                    />
                  }
                  label="Mark as Urgent Hiring"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={newJob.isActive}
                      onChange={(e) => handleInputChange('isActive', e.target.checked)}
                    />
                  }
                  label="Publish Job Immediately"
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateJobDialogOpen(false)}>Cancel</Button>
          {activeStep > 0 && (
            <Button onClick={() => setActiveStep(activeStep - 1)}>
              Back
            </Button>
          )}
          {activeStep < jobSteps.length - 1 ? (
            <Button
              variant="contained"
              onClick={() => setActiveStep(activeStep + 1)}
              disabled={!newJob.title || !newJob.company || !newJob.description}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleCreateJob}
              disabled={!newJob.title || !newJob.company || !newJob.description || !newJob.contactEmail}
            >
              Post Job
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Job Details Dialog */}
      <Dialog open={jobDetailsDialogOpen} onClose={() => setJobDetailsDialogOpen(false)} maxWidth="md" fullWidth>
        {selectedJob && (
          <>
            <DialogTitle>{selectedJob.title}</DialogTitle>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Company</Typography>
                  <Typography variant="body1">{selectedJob.company}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Location</Typography>
                  <Typography variant="body1">{selectedJob.location}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Job Type</Typography>
                  <Typography variant="body1">{selectedJob.jobType.replace('-', ' ')}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Salary</Typography>
                  <Typography variant="body1">{selectedJob.salaryRange}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Applications</Typography>
                  <Typography variant="body1">{selectedJob.applications}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="textSecondary">Views</Typography>
                  <Typography variant="body1">{selectedJob.views}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="textSecondary">Description</Typography>
                  <Typography variant="body1">{selectedJob.description}</Typography>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setJobDetailsDialogOpen(false)}>Close</Button>
              <Button startIcon={<Edit />}>Edit Job</Button>
              <Button startIcon={<Assessment />}>View Analytics</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Applications Dialog */}
      <Dialog open={applicationsDialogOpen} onClose={() => setApplicationsDialogOpen(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          Applications for {selectedJob?.title}
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            This feature would show a list of all applicants with their resumes, cover letters, and application details.
          </Alert>
          <Typography variant="body1">
            {selectedJob?.applications || 0} applications received for this position.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApplicationsDialogOpen(false)}>Close</Button>
          <Button startIcon={<Download />}>Export Applications</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default JobPosting;