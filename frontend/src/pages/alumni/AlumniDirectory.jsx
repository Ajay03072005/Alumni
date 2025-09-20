import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Paper,
  IconButton
} from '@mui/material';
import { Search, FilterList, LocationOn, Work, School } from '@mui/icons-material';

const AlumniDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    graduationYear: '',
    degree: '',
    location: '',
    industry: ''
  });

  // Mock data - replace with actual API call
  const alumni = [
    {
      id: 1,
      name: 'John Smith',
      graduationYear: 2018,
      degree: 'Computer Science',
      company: 'Tech Corp',
      position: 'Software Engineer',
      location: 'San Francisco, CA',
      profilePicture: null
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      graduationYear: 2015,
      degree: 'Business Administration',
      company: 'StartupXYZ',
      position: 'Product Manager',
      location: 'New York, NY',
      profilePicture: null
    },
    {
      id: 3,
      name: 'Michael Davis',
      graduationYear: 2020,
      degree: 'Engineering',
      company: 'Innovation Labs',
      position: 'Senior Engineer',
      location: 'Austin, TX',
      profilePicture: null
    }
  ];

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const filteredAlumni = alumni.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.position.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesYear = !filters.graduationYear || person.graduationYear.toString() === filters.graduationYear;
    const matchesDegree = !filters.degree || person.degree.includes(filters.degree);
    const matchesLocation = !filters.location || person.location.includes(filters.location);
    
    return matchesSearch && matchesYear && matchesDegree && matchesLocation;
  });

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          Alumni Directory
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Connect with fellow alumni from our institution
        </Typography>

        {/* Search and Filters */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Search alumni..."
                variant="outlined"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <FilterList sx={{ color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {filteredAlumni.length} alumni found
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Graduation Year</InputLabel>
                <Select
                  value={filters.graduationYear}
                  onChange={(e) => handleFilterChange('graduationYear', e.target.value)}
                  label="Graduation Year"
                >
                  <MenuItem value="">All Years</MenuItem>
                  <MenuItem value="2020">2020</MenuItem>
                  <MenuItem value="2018">2018</MenuItem>
                  <MenuItem value="2015">2015</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Degree</InputLabel>
                <Select
                  value={filters.degree}
                  onChange={(e) => handleFilterChange('degree', e.target.value)}
                  label="Degree"
                >
                  <MenuItem value="">All Degrees</MenuItem>
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="Business">Business</MenuItem>
                  <MenuItem value="Engineering">Engineering</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Location</InputLabel>
                <Select
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  label="Location"
                >
                  <MenuItem value="">All Locations</MenuItem>
                  <MenuItem value="San Francisco">San Francisco</MenuItem>
                  <MenuItem value="New York">New York</MenuItem>
                  <MenuItem value="Austin">Austin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => setFilters({ graduationYear: '', degree: '', location: '', industry: '' })}
              >
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* Alumni Grid */}
        <Grid container spacing={3}>
          {filteredAlumni.map((person) => (
            <Grid item xs={12} sm={6} md={4} key={person.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                    cursor: 'pointer'
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      src={person.profilePicture}
                      sx={{ width: 60, height: 60, mr: 2 }}
                    >
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {person.name}
                      </Typography>
                      <Chip
                        label={`Class of ${person.graduationYear}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <School sx={{ fontSize: 16, color: 'text.secondary', mr: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {person.degree}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Work sx={{ fontSize: 16, color: 'text.secondary', mr: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {person.position} at {person.company}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn sx={{ fontSize: 16, color: 'text.secondary', mr: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {person.location}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                    <Button variant="outlined" size="small" fullWidth>
                      View Profile
                    </Button>
                    <Button variant="contained" size="small" fullWidth>
                      Connect
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredAlumni.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No alumni found matching your criteria
            </Typography>
            <Button
              variant="outlined"
              sx={{ mt: 2 }}
              onClick={() => {
                setSearchTerm('');
                setFilters({ graduationYear: '', degree: '', location: '', industry: '' });
              }}
            >
              Clear All Filters
            </Button>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default AlumniDirectory;