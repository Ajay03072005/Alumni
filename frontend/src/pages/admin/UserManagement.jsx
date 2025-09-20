import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Tabs,
  Tab,
  Badge,
  Menu,
  Switch,
  FormControlLabel,
  Alert,
  Snackbar
} from '@mui/material';
import {
  People,
  Search,
  FilterList,
  Add,
  Edit,
  Delete,
  Block,
  CheckCircle,
  Email,
  Phone,
  School,
  Business,
  MoreVert,
  Download,
  Upload,
  Visibility,
  VisibilityOff,
  AdminPanelSettings,
  Person,
  Group
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const UserManagement = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [currentTab, setCurrentTab] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState('view'); // 'view', 'edit', 'create'
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const [userForm, setUserForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'student',
    status: 'active',
    graduationYear: '',
    major: '',
    company: '',
    jobTitle: '',
    location: ''
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter, statusFilter, currentTab]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/users');
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      // Mock data for development
      setUsers([
        {
          id: 1,
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@email.com',
          role: 'student',
          status: 'active',
          graduationYear: 2025,
          major: 'Computer Science',
          joinDate: '2025-01-15',
          lastLogin: '2025-09-20T08:30:00Z',
          verified: true
        },
        {
          id: 2,
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane.smith@email.com',
          role: 'alumni',
          status: 'active',
          graduationYear: 2020,
          major: 'Business Administration',
          company: 'TechCorp Inc.',
          jobTitle: 'Senior Manager',
          location: 'New York, NY',
          joinDate: '2020-06-15',
          lastLogin: '2025-09-19T14:45:00Z',
          verified: true
        },
        {
          id: 3,
          firstName: 'Michael',
          lastName: 'Johnson',
          email: 'michael.j@email.com',
          role: 'alumni',
          status: 'pending',
          graduationYear: 2018,
          major: 'Engineering',
          company: 'InnovateX',
          jobTitle: 'Lead Engineer',
          location: 'San Francisco, CA',
          joinDate: '2025-09-18',
          lastLogin: null,
          verified: false
        },
        {
          id: 4,
          firstName: 'Sarah',
          lastName: 'Wilson',
          email: 'sarah.wilson@email.com',
          role: 'admin',
          status: 'active',
          graduationYear: 2015,
          major: 'Information Systems',
          joinDate: '2020-01-10',
          lastLogin: '2025-09-20T09:15:00Z',
          verified: true
        },
        {
          id: 5,
          firstName: 'Robert',
          lastName: 'Brown',
          email: 'robert.brown@email.com',
          role: 'student',
          status: 'inactive',
          graduationYear: 2024,
          major: 'Mathematics',
          joinDate: '2024-08-20',
          lastLogin: '2025-08-15T10:20:00Z',
          verified: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = users;

    // Filter by tab (role)
    if (currentTab === 1) {
      filtered = filtered.filter(user => user.role === 'student');
    } else if (currentTab === 2) {
      filtered = filtered.filter(user => user.role === 'alumni');
    } else if (currentTab === 3) {
      filtered = filtered.filter(user => user.role === 'admin');
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(user =>
        `${user.firstName} ${user.lastName} ${user.email}`.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by role (additional filter)
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }

    setFilteredUsers(filtered);
  };

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
    setPage(0);
  };

  const handleUserAction = async (action, userId) => {
    try {
      switch (action) {
        case 'activate':
          await api.put(`/admin/users/${userId}`, { status: 'active' });
          break;
        case 'deactivate':
          await api.put(`/admin/users/${userId}`, { status: 'inactive' });
          break;
        case 'verify':
          await api.put(`/admin/users/${userId}`, { verified: true });
          break;
        case 'delete':
          await api.delete(`/admin/users/${userId}`);
          break;
        default:
          break;
      }
      
      await fetchUsers();
      setSnackbar({ 
        open: true, 
        message: `User ${action}d successfully`, 
        severity: 'success' 
      });
    } catch (error) {
      setSnackbar({ 
        open: true, 
        message: `Failed to ${action} user`, 
        severity: 'error' 
      });
    }
    setActionMenuAnchor(null);
  };

  const handleDialogOpen = (mode, userData = null) => {
    setDialogMode(mode);
    if (userData) {
      setSelectedUser(userData);
      setUserForm(userData);
    } else {
      setUserForm({
        firstName: '',
        lastName: '',
        email: '',
        role: 'student',
        status: 'active',
        graduationYear: '',
        major: '',
        company: '',
        jobTitle: '',
        location: ''
      });
    }
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedUser(null);
  };

  const handleUserSave = async () => {
    try {
      if (dialogMode === 'create') {
        await api.post('/admin/users', userForm);
        setSnackbar({ 
          open: true, 
          message: 'User created successfully', 
          severity: 'success' 
        });
      } else if (dialogMode === 'edit') {
        await api.put(`/admin/users/${selectedUser.id}`, userForm);
        setSnackbar({ 
          open: true, 
          message: 'User updated successfully', 
          severity: 'success' 
        });
      }
      
      await fetchUsers();
      handleDialogClose();
    } catch (error) {
      setSnackbar({ 
        open: true, 
        message: 'Failed to save user', 
        severity: 'error' 
      });
    }
  };

  const getStatusChip = (status, verified) => {
    if (!verified && status === 'active') {
      return <Chip label="Pending Verification" size="small" color="warning" />;
    }
    
    const color = status === 'active' ? 'success' : status === 'pending' ? 'warning' : 'error';
    return <Chip label={status.charAt(0).toUpperCase() + status.slice(1)} size="small" color={color} />;
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <AdminPanelSettings />;
      case 'alumni': return <Business />;
      case 'student': return <School />;
      default: return <Person />;
    }
  };

  const tabLabels = ['All Users', 'Students', 'Alumni', 'Admins'];
  const tabCounts = [
    users.length,
    users.filter(u => u.role === 'student').length,
    users.filter(u => u.role === 'alumni').length,
    users.filter(u => u.role === 'admin').length
  ];

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            User Management
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Manage student, alumni, and admin accounts
          </Typography>
        </Box>
        <Box>
          <Button
            variant="outlined"
            startIcon={<Download />}
            sx={{ mr: 1 }}
          >
            Export
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleDialogOpen('create')}
          >
            Add User
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Search users"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                label="Role"
              >
                <MenuItem value="all">All Roles</MenuItem>
                <MenuItem value="student">Student</MenuItem>
                <MenuItem value="alumni">Alumni</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label="Status"
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              variant="outlined"
              startIcon={<FilterList />}
              fullWidth
            >
              More Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={currentTab} onChange={handleTabChange}>
          {tabLabels.map((label, index) => (
            <Tab
              key={index}
              label={
                <Badge badgeContent={tabCounts[index]} color="primary">
                  {label}
                </Badge>
              }
            />
          ))}
        </Tabs>
      </Paper>

      {/* Users Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Graduation Year</TableCell>
                <TableCell>Last Login</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((userData) => (
                  <TableRow key={userData.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                          {getRoleIcon(userData.role)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {userData.firstName} {userData.lastName}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {userData.email}
                          </Typography>
                          {userData.major && (
                            <Typography variant="caption" display="block" color="textSecondary">
                              {userData.major}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={userData.role.charAt(0).toUpperCase() + userData.role.slice(1)}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      {getStatusChip(userData.status, userData.verified)}
                    </TableCell>
                    <TableCell>
                      {userData.graduationYear || '-'}
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption">
                        {userData.lastLogin 
                          ? new Date(userData.lastLogin).toLocaleDateString()
                          : 'Never'
                        }
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <IconButton 
                        size="small"
                        onClick={() => handleDialogOpen('view', userData)}
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton 
                        size="small"
                        onClick={() => handleDialogOpen('edit', userData)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          setSelectedUser(userData);
                          setActionMenuAnchor(e.currentTarget);
                        }}
                      >
                        <MoreVert />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredUsers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </Paper>

      {/* Action Menu */}
      <Menu
        anchorEl={actionMenuAnchor}
        open={Boolean(actionMenuAnchor)}
        onClose={() => setActionMenuAnchor(null)}
      >
        <MenuItem onClick={() => handleUserAction('activate', selectedUser?.id)}>
          <CheckCircle sx={{ mr: 1 }} /> Activate
        </MenuItem>
        <MenuItem onClick={() => handleUserAction('deactivate', selectedUser?.id)}>
          <Block sx={{ mr: 1 }} /> Deactivate
        </MenuItem>
        <MenuItem onClick={() => handleUserAction('verify', selectedUser?.id)}>
          <Visibility sx={{ mr: 1 }} /> Verify
        </MenuItem>
        <MenuItem onClick={() => handleUserAction('delete', selectedUser?.id)} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>

      {/* User Dialog */}
      <Dialog open={dialogOpen} onClose={handleDialogClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {dialogMode === 'create' ? 'Add New User' : 
           dialogMode === 'edit' ? 'Edit User' : 'User Details'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                value={userForm.firstName}
                onChange={(e) => setUserForm({ ...userForm, firstName: e.target.value })}
                disabled={dialogMode === 'view'}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                value={userForm.lastName}
                onChange={(e) => setUserForm({ ...userForm, lastName: e.target.value })}
                disabled={dialogMode === 'view'}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                disabled={dialogMode === 'view'}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={userForm.role}
                  onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                  label="Role"
                  disabled={dialogMode === 'view'}
                >
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="alumni">Alumni</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={userForm.status}
                  onChange={(e) => setUserForm({ ...userForm, status: e.target.value })}
                  label="Status"
                  disabled={dialogMode === 'view'}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Graduation Year"
                type="number"
                value={userForm.graduationYear}
                onChange={(e) => setUserForm({ ...userForm, graduationYear: e.target.value })}
                disabled={dialogMode === 'view'}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Major"
                value={userForm.major}
                onChange={(e) => setUserForm({ ...userForm, major: e.target.value })}
                disabled={dialogMode === 'view'}
              />
            </Grid>
            {userForm.role === 'alumni' && (
              <>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Company"
                    value={userForm.company}
                    onChange={(e) => setUserForm({ ...userForm, company: e.target.value })}
                    disabled={dialogMode === 'view'}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Job Title"
                    value={userForm.jobTitle}
                    onChange={(e) => setUserForm({ ...userForm, jobTitle: e.target.value })}
                    disabled={dialogMode === 'view'}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Location"
                    value={userForm.location}
                    onChange={(e) => setUserForm({ ...userForm, location: e.target.value })}
                    disabled={dialogMode === 'view'}
                  />
                </Grid>
              </>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>
            {dialogMode === 'view' ? 'Close' : 'Cancel'}
          </Button>
          {dialogMode !== 'view' && (
            <Button onClick={handleUserSave} variant="contained">
              {dialogMode === 'create' ? 'Create User' : 'Save Changes'}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default UserManagement;