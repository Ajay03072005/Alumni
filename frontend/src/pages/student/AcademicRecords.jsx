import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider
} from '@mui/material';
import {
  School,
  Grade,
  Assignment,
  TrendingUp,
  Download,
  Visibility,
  CalendarToday,
  BookmarkBorder
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AcademicRecords = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [academicData, setAcademicData] = useState({
    transcript: [],
    currentSemester: [],
    gpaHistory: [],
    degreeProgress: {},
    achievements: []
  });
  const [loading, setLoading] = useState(true);
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');

  useEffect(() => {
    fetchAcademicData();
  }, []);

  const fetchAcademicData = async () => {
    try {
      const response = await api.get('/students/academic-info');
      setAcademicData(response.data);
    } catch (error) {
      console.error('Error fetching academic data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const calculateGPA = (courses) => {
    if (!courses || courses.length === 0) return 0;
    const totalPoints = courses.reduce((sum, course) => sum + (course.grade_points * course.credits), 0);
    const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
  };

  const getGradeColor = (grade) => {
    const gradeColors = {
      'A+': 'success',
      'A': 'success',
      'A-': 'success',
      'B+': 'info',
      'B': 'info',
      'B-': 'info',
      'C+': 'warning',
      'C': 'warning',
      'C-': 'warning',
      'D': 'error',
      'F': 'error'
    };
    return gradeColors[grade] || 'default';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading academic records...</Typography>
      </Container>
    );
  }

  const TabPanel = ({ children, value, index, ...other }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`academic-tabpanel-${index}`}
      aria-labelledby={`academic-tab-${index}`}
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
          Academic Records
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Track your academic progress, view transcripts, and manage course enrollment
        </Typography>
      </Paper>

      {/* Academic Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Grade color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="primary">
                {academicData.degreeProgress?.currentGPA || '3.75'}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Current GPA
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Assignment color="secondary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="secondary">
                {academicData.degreeProgress?.creditsEarned || '120'}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Credits Earned
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <School color="success.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="success.main">
                {academicData.degreeProgress?.completionPercentage || '75'}%
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Degree Progress
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2}>
            <CardContent sx={{ textAlign: 'center' }}>
              <TrendingUp color="info.main" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="info.main">
                {academicData.transcript?.filter(course => course.semester === 'Current').length || '5'}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Current Courses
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
          <Tab label="Current Semester" />
          <Tab label="Full Transcript" />
          <Tab label="Degree Progress" />
          <Tab label="Achievements" />
        </Tabs>

        {/* Current Semester Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">Current Semester - Fall 2025</Typography>
            <Button
              variant="contained"
              startIcon={<Assignment />}
              onClick={() => setEnrollDialogOpen(true)}
            >
              Enroll in Course
            </Button>
          </Box>

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Course Code</TableCell>
                  <TableCell>Course Name</TableCell>
                  <TableCell>Credits</TableCell>
                  <TableCell>Instructor</TableCell>
                  <TableCell>Schedule</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(academicData.currentSemester?.length > 0 ? academicData.currentSemester : [
                  { id: 1, courseCode: 'CS 401', courseName: 'Advanced Algorithms', credits: 3, instructor: 'Dr. Smith', schedule: 'MWF 10:00-11:00', status: 'Enrolled' },
                  { id: 2, courseCode: 'CS 425', courseName: 'Database Systems', credits: 3, instructor: 'Dr. Johnson', schedule: 'TTh 2:00-3:30', status: 'Enrolled' },
                  { id: 3, courseCode: 'CS 450', courseName: 'Software Engineering', credits: 4, instructor: 'Prof. Wilson', schedule: 'MWF 1:00-2:00', status: 'Enrolled' },
                  { id: 4, courseCode: 'MATH 301', courseName: 'Statistics', credits: 3, instructor: 'Dr. Brown', schedule: 'TTh 11:00-12:30', status: 'Enrolled' }
                ]).map((course) => (
                  <TableRow key={course.id}>
                    <TableCell>{course.courseCode}</TableCell>
                    <TableCell>{course.courseName}</TableCell>
                    <TableCell>{course.credits}</TableCell>
                    <TableCell>{course.instructor}</TableCell>
                    <TableCell>{course.schedule}</TableCell>
                    <TableCell>
                      <Chip label={course.status} color="primary" size="small" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        {/* Full Transcript Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">Complete Academic Transcript</Typography>
            <Button variant="outlined" startIcon={<Download />}>
              Download PDF
            </Button>
          </Box>

          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Semester</TableCell>
                  <TableCell>Course Code</TableCell>
                  <TableCell>Course Name</TableCell>
                  <TableCell>Credits</TableCell>
                  <TableCell>Grade</TableCell>
                  <TableCell>Grade Points</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(academicData.transcript?.length > 0 ? academicData.transcript : [
                  { id: 1, semester: 'Fall 2023', courseCode: 'CS 101', courseName: 'Intro to Programming', credits: 3, grade: 'A', gradePoints: 4.0 },
                  { id: 2, semester: 'Fall 2023', courseCode: 'MATH 151', courseName: 'Calculus I', credits: 4, grade: 'B+', gradePoints: 3.3 },
                  { id: 3, semester: 'Spring 2024', courseCode: 'CS 201', courseName: 'Data Structures', credits: 3, grade: 'A-', gradePoints: 3.7 },
                  { id: 4, semester: 'Spring 2024', courseCode: 'CS 250', courseName: 'Computer Organization', credits: 3, grade: 'B', gradePoints: 3.0 },
                  { id: 5, semester: 'Fall 2024', courseCode: 'CS 301', courseName: 'Algorithms', credits: 3, grade: 'A', gradePoints: 4.0 },
                  { id: 6, semester: 'Fall 2024', courseCode: 'CS 350', courseName: 'Operating Systems', credits: 3, grade: 'B+', gradePoints: 3.3 }
                ]).map((course) => (
                  <TableRow key={course.id}>
                    <TableCell>{course.semester}</TableCell>
                    <TableCell>{course.courseCode}</TableCell>
                    <TableCell>{course.courseName}</TableCell>
                    <TableCell>{course.credits}</TableCell>
                    <TableCell>
                      <Chip 
                        label={course.grade} 
                        color={getGradeColor(course.grade)} 
                        size="small" 
                      />
                    </TableCell>
                    <TableCell>{course.gradePoints}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        {/* Degree Progress Tab */}
        <TabPanel value={tabValue} index={2}>
          <Typography variant="h6" gutterBottom>
            Degree Requirements Progress
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" gutterBottom>
                    Core Requirements
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Computer Science Core</Typography>
                      <Typography variant="body2">36/42 credits</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={85} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Mathematics</Typography>
                      <Typography variant="body2">15/18 credits</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={83} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Science Requirements</Typography>
                      <Typography variant="body2">8/12 credits</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={67} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" gutterBottom>
                    General Education
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Liberal Arts</Typography>
                      <Typography variant="body2">18/21 credits</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={86} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Communication</Typography>
                      <Typography variant="body2">6/6 credits</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={100} sx={{ height: 8, borderRadius: 4 }} color="success" />
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Electives</Typography>
                      <Typography variant="body2">12/15 credits</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={80} sx={{ height: 8, borderRadius: 4 }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Achievements Tab */}
        <TabPanel value={tabValue} index={3}>
          <Typography variant="h6" gutterBottom>
            Academic Achievements & Awards
          </Typography>
          
          <List>
            {(academicData.achievements?.length > 0 ? academicData.achievements : [
              { id: 1, title: 'Dean\'s List', description: 'Fall 2024 Semester', date: '2024-12-15', type: 'Academic' },
              { id: 2, title: 'Programming Competition Winner', description: 'First place in Annual Coding Challenge', date: '2024-11-20', type: 'Competition' },
              { id: 3, title: 'Outstanding Student Award', description: 'Computer Science Department', date: '2024-05-15', type: 'Award' },
              { id: 4, title: 'Honor Society Member', description: 'Alpha Chi National Honor Society', date: '2024-03-10', type: 'Membership' }
            ]).map((achievement, index) => (
              <React.Fragment key={achievement.id}>
                <ListItem>
                  <ListItemIcon>
                    <BookmarkBorder color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={achievement.title}
                    secondary={
                      <Box>
                        <Typography variant="body2" color="textSecondary">
                          {achievement.description}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {new Date(achievement.date).toLocaleDateString()}
                        </Typography>
                      </Box>
                    }
                  />
                  <Chip label={achievement.type} size="small" color="primary" />
                </ListItem>
                {index < academicData.achievements?.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </TabPanel>
      </Paper>

      {/* Course Enrollment Dialog */}
      <Dialog open={enrollDialogOpen} onClose={() => setEnrollDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Enroll in New Course</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            label="Select Course"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            margin="normal"
          >
            <MenuItem value="CS 460">CS 460 - Machine Learning</MenuItem>
            <MenuItem value="CS 470">CS 470 - Web Development</MenuItem>
            <MenuItem value="CS 480">CS 480 - Mobile App Development</MenuItem>
            <MenuItem value="MATH 401">MATH 401 - Linear Algebra</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEnrollDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setEnrollDialogOpen(false)}>
            Enroll
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AcademicRecords;