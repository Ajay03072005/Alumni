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
  ListItemSecondaryAction,
  IconButton,
  Avatar,
  Divider,
  LinearProgress,
  Tabs,
  Tab,
  Alert
} from '@mui/material';
import {
  Search,
  Work,
  LocationOn,
  AttachMoney,
  Schedule,
  BookmarkBorder,
  Bookmark,
  Send,
  Visibility,
  Business,
  School,
  Star,
  FilterList
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const JobSearch = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('');
  const [experienceFilter, setExperienceFilter] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobDetailsOpen, setJobDetailsOpen] = useState(false);
  const [applicationDialogOpen, setApplicationDialogOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  useEffect(() => {
    fetchJobData();
  }, []);

  const fetchJobData = async () => {
    try {
      const [jobsResponse, savedResponse, applicationsResponse] = await Promise.all([
        api.get('/students/jobs'),
        api.get('/students/saved-jobs'),
        api.get('/students/applications')
      ]);
      setJobs(jobsResponse.data);
      setSavedJobs(savedResponse.data);
      setApplications(applicationsResponse.data);
    } catch (error) {
      console.error('Error fetching job data:', error);
      // Set mock data for demonstration
      setJobs([
        {
          id: 1,
          title: 'Software Engineer Intern',
          company: 'TechCorp Inc.',
          location: 'San Francisco, CA',
          type: 'Internship',
          salary: '$25-30/hour',
          experience: 'Entry Level',
          description: 'Join our dynamic team as a Software Engineer Intern. Work on cutting-edge projects using React, Node.js, and cloud technologies.',
          requirements: ['Currently pursuing CS degree', 'Knowledge of JavaScript', 'Familiarity with React', 'Strong problem-solving skills'],
          benefits: ['Flexible hours', 'Mentorship program', 'Free lunch', 'Learning stipend'],
          posted: '2025-09-18',
          deadline: '2025-10-15',
          companyLogo: null
        },
        {
          id: 2,
          title: 'Frontend Developer',
          company: 'StartupXYZ',
          location: 'Remote',
          type: 'Full-time',
          salary: '$70k-85k',
          experience: 'Entry Level',
          description: 'Looking for a passionate Frontend Developer to join our growing team. Build beautiful, responsive web applications.',
          requirements: ['Bachelor\'s degree in CS or related field', 'Proficiency in React/Vue/Angular', 'Experience with responsive design', 'Git knowledge'],
          benefits: ['Remote work', 'Health insurance', 'Stock options', 'Professional development'],
          posted: '2025-09-17',
          deadline: '2025-10-20',
          companyLogo: null
        },
        {
          id: 3,
          title: 'Data Analyst Intern',
          company: 'DataCorp',
          location: 'New York, NY',
          type: 'Internship',
          salary: '$20-25/hour',
          experience: 'Entry Level',
          description: 'Analyze large datasets to derive meaningful insights. Work with Python, SQL, and visualization tools.',
          requirements: ['Statistics or Data Science background', 'Python/R proficiency', 'SQL knowledge', 'Analytical mindset'],
          benefits: ['Hands-on experience', 'Networking opportunities', 'Certificate program', 'Possible full-time offer'],
          posted: '2025-09-16',
          deadline: '2025-10-10',
          companyLogo: null
        },
        {
          id: 4,
          title: 'UX/UI Designer',
          company: 'DesignStudio',
          location: 'Austin, TX',
          type: 'Part-time',
          salary: '$30-40/hour',
          experience: 'Entry Level',
          description: 'Create intuitive and beautiful user interfaces. Collaborate with development teams to bring designs to life.',
          requirements: ['Design portfolio', 'Figma/Sketch experience', 'Understanding of UX principles', 'Communication skills'],
          benefits: ['Creative freedom', 'Flexible schedule', 'Design software licenses', 'Portfolio development'],
          posted: '2025-09-15',
          deadline: '2025-10-25',
          companyLogo: null
        }
      ]);
      setSavedJobs([]);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleJobClick = (job) => {
    setSelectedJob(job);
    setJobDetailsOpen(true);
  };

  const handleSaveJob = async (jobId) => {
    try {
      await api.post(`/students/save-job/${jobId}`);
      setSavedJobs([...savedJobs, jobs.find(job => job.id === jobId)]);
    } catch (error) {
      console.error('Error saving job:', error);
    }
  };

  const handleUnsaveJob = async (jobId) => {
    try {
      await api.delete(`/students/save-job/${jobId}`);
      setSavedJobs(savedJobs.filter(job => job.id !== jobId));
    } catch (error) {
      console.error('Error unsaving job:', error);
    }
  };

  const handleApplyToJob = async () => {
    try {
      await api.post(`/students/apply-job/${selectedJob.id}`, {
        coverLetter,
        resume: user?.resume
      });
      setApplications([...applications, { ...selectedJob, appliedDate: new Date(), status: 'Applied' }]);
      setApplicationDialogOpen(false);
      setJobDetailsOpen(false);
      setCoverLetter('');
    } catch (error) {
      console.error('Error applying to job:', error);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = !jobTypeFilter || job.type === jobTypeFilter;
    const matchesExperience = !experienceFilter || job.experience === experienceFilter;
    
    return matchesSearch && matchesLocation && matchesType && matchesExperience;
  });

  const getApplicationStatus = (jobId) => {
    const application = applications.find(app => app.id === jobId);
    return application ? application.status : null;
  };

  const getStatusColor = (status) => {
    const colors = {
      'Applied': 'info',
      'Under Review': 'warning',
      'Interview': 'primary',
      'Offered': 'success',
      'Rejected': 'error'
    };
    return colors[status] || 'default';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading job opportunities...</Typography>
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

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Job Opportunities
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Discover internships, part-time, and full-time positions tailored for students
        </Typography>
      </Paper>

      {/* Search and Filters */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search jobs, companies..."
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
              <InputLabel>Job Type</InputLabel>
              <Select
                value={jobTypeFilter}
                onChange={(e) => setJobTypeFilter(e.target.value)}
                label="Job Type"
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="Internship">Internship</MenuItem>
                <MenuItem value="Part-time">Part-time</MenuItem>
                <MenuItem value="Full-time">Full-time</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Experience</InputLabel>
              <Select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                label="Experience"
              >
                <MenuItem value="">All Levels</MenuItem>
                <MenuItem value="Entry Level">Entry Level</MenuItem>
                <MenuItem value="Mid Level">Mid Level</MenuItem>
                <MenuItem value="Senior Level">Senior Level</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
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
          <Tab label={`All Jobs (${filteredJobs.length})`} />
          <Tab label={`Saved Jobs (${savedJobs.length})`} />
          <Tab label={`My Applications (${applications.length})`} />
        </Tabs>

        {/* All Jobs Tab */}
        <TabPanel value={tabValue} index={0}>
          {filteredJobs.length === 0 ? (
            <Alert severity="info">
              No jobs found matching your criteria. Try adjusting your search filters.
            </Alert>
          ) : (
            <Grid container spacing={3}>
              {filteredJobs.map((job) => (
                <Grid item xs={12} md={6} key={job.id}>
                  <Card elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                            <Business />
                          </Avatar>
                          <Box>
                            <Typography variant="h6" component="h3">
                              {job.title}
                            </Typography>
                            <Typography variant="subtitle2" color="textSecondary">
                              {job.company}
                            </Typography>
                          </Box>
                        </Box>
                        <IconButton
                          onClick={() => savedJobs.some(saved => saved.id === job.id) 
                            ? handleUnsaveJob(job.id) 
                            : handleSaveJob(job.id)
                          }
                        >
                          {savedJobs.some(saved => saved.id === job.id) ? 
                            <Bookmark color="primary" /> : 
                            <BookmarkBorder />
                          }
                        </IconButton>
                      </Box>
                      
                      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        <Chip 
                          icon={<Work />} 
                          label={job.type} 
                          size="small" 
                          color="primary" 
                        />
                        <Chip 
                          icon={<LocationOn />} 
                          label={job.location} 
                          size="small" 
                          variant="outlined" 
                        />
                        <Chip 
                          icon={<AttachMoney />} 
                          label={job.salary} 
                          size="small" 
                          variant="outlined" 
                        />
                      </Box>

                      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                        {job.description.substring(0, 150)}...
                      </Typography>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="caption" color="textSecondary">
                          Posted {new Date(job.posted).toLocaleDateString()}
                        </Typography>
                        {getApplicationStatus(job.id) && (
                          <Chip 
                            label={getApplicationStatus(job.id)} 
                            size="small"
                            color={getStatusColor(getApplicationStatus(job.id))}
                          />
                        )}
                      </Box>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => handleJobClick(job)}
                      >
                        View Details
                      </Button>
                      {!getApplicationStatus(job.id) && (
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<Send />}
                          onClick={() => {
                            setSelectedJob(job);
                            setApplicationDialogOpen(true);
                          }}
                        >
                          Apply Now
                        </Button>
                      )}
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </TabPanel>

        {/* Saved Jobs Tab */}
        <TabPanel value={tabValue} index={1}>
          {savedJobs.length === 0 ? (
            <Alert severity="info">
              No saved jobs yet. Save jobs you're interested in for easy access later.
            </Alert>
          ) : (
            <List>
              {savedJobs.map((job, index) => (
                <React.Fragment key={job.id}>
                  <ListItem>
                    <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                      <Work />
                    </Avatar>
                    <ListItemText
                      primary={job.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {job.company} • {job.location} • {job.type}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            Deadline: {new Date(job.deadline).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleJobClick(job)}
                        sx={{ mr: 1 }}
                      >
                        View
                      </Button>
                      <IconButton onClick={() => handleUnsaveJob(job.id)}>
                        <Bookmark color="primary" />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < savedJobs.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>

        {/* Applications Tab */}
        <TabPanel value={tabValue} index={2}>
          {applications.length === 0 ? (
            <Alert severity="info">
              No applications submitted yet. Start applying to jobs that interest you!
            </Alert>
          ) : (
            <List>
              {applications.map((application, index) => (
                <React.Fragment key={application.id}>
                  <ListItem>
                    <Avatar sx={{ mr: 2, bgcolor: 'secondary.main' }}>
                      <Send />
                    </Avatar>
                    <ListItemText
                      primary={application.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="textSecondary">
                            {application.company} • Applied {new Date(application.appliedDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <Chip 
                        label={application.status} 
                        size="small"
                        color={getStatusColor(application.status)}
                        sx={{ mr: 1 }}
                      />
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleJobClick(application)}
                      >
                        View Job
                      </Button>
                    </ListItemSecondaryAction>
                  </ListItem>
                  {index < applications.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </TabPanel>
      </Paper>

      {/* Job Details Dialog */}
      <Dialog open={jobDetailsOpen} onClose={() => setJobDetailsOpen(false)} maxWidth="md" fullWidth>
        {selectedJob && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                  <Business />
                </Avatar>
                <Box>
                  <Typography variant="h6">{selectedJob.title}</Typography>
                  <Typography variant="subtitle2" color="textSecondary">
                    {selectedJob.company}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ mb: 3 }}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Location</Typography>
                    <Typography variant="body1">{selectedJob.location}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Job Type</Typography>
                    <Typography variant="body1">{selectedJob.type}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Salary</Typography>
                    <Typography variant="body1">{selectedJob.salary}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Experience Level</Typography>
                    <Typography variant="body1">{selectedJob.experience}</Typography>
                  </Grid>
                </Grid>
              </Box>

              <Typography variant="h6" gutterBottom>Job Description</Typography>
              <Typography variant="body2" paragraph>{selectedJob.description}</Typography>

              <Typography variant="h6" gutterBottom>Requirements</Typography>
              <List dense>
                {selectedJob.requirements?.map((req, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={`• ${req}`} />
                  </ListItem>
                ))}
              </List>

              <Typography variant="h6" gutterBottom>Benefits</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {selectedJob.benefits?.map((benefit, index) => (
                  <Chip key={index} label={benefit} size="small" variant="outlined" />
                ))}
              </Box>

              <Alert severity="info" sx={{ mt: 2 }}>
                Application deadline: {new Date(selectedJob.deadline).toLocaleDateString()}
              </Alert>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setJobDetailsOpen(false)}>Close</Button>
              {!getApplicationStatus(selectedJob.id) && (
                <Button
                  variant="contained"
                  startIcon={<Send />}
                  onClick={() => {
                    setApplicationDialogOpen(true);
                    setJobDetailsOpen(false);
                  }}
                >
                  Apply Now
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Application Dialog */}
      <Dialog open={applicationDialogOpen} onClose={() => setApplicationDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Apply to {selectedJob?.title}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="textSecondary" paragraph>
            Your profile and resume will be automatically included with this application.
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={6}
            label="Cover Letter"
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            placeholder="Tell the employer why you're interested in this position and what makes you a good fit..."
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApplicationDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleApplyToJob}
            disabled={!coverLetter.trim()}
          >
            Submit Application
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default JobSearch;