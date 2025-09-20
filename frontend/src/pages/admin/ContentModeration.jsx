import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Chip,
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
  Alert,
  Snackbar,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  Gavel,
  Flag,
  CheckCircle,
  Cancel,
  Visibility,
  VisibilityOff,
  Warning,
  Report,
  Event,
  Work,
  Message,
  Person,
  MoreVert,
  Search,
  FilterList,
  Block,
  Delete,
  Assignment
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const ContentModeration = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [contentItems, setContentItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [currentTab, setCurrentTab] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [moderationNote, setModerationNote] = useState('');

  useEffect(() => {
    fetchContentItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [contentItems, searchTerm, statusFilter, typeFilter, currentTab]);

  const fetchContentItems = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/moderation');
      setContentItems(response.data.items || []);
    } catch (error) {
      console.error('Error fetching content items:', error);
      // Mock data for development
      setContentItems([
        {
          id: 1,
          type: 'event',
          title: 'Alumni Networking Night 2025',
          description: 'Join us for an evening of networking and career discussions with fellow alumni.',
          author: 'Jane Smith',
          authorId: 12,
          status: 'pending',
          flaggedBy: 'System',
          flagReason: 'Inappropriate content detected',
          createdAt: '2025-09-19T10:30:00Z',
          flaggedAt: '2025-09-19T11:00:00Z',
          priority: 'Medium',
          category: 'Events',
          metadata: {
            location: 'New York, NY',
            date: '2025-10-15',
            expectedAttendees: 50
          }
        },
        {
          id: 2,
          type: 'job',
          title: 'Senior Software Engineer - TechCorp',
          description: 'We are looking for an experienced software engineer to join our growing team. Must have 5+ years of experience in React and Node.js.',
          author: 'TechCorp HR',
          authorId: 45,
          status: 'flagged',
          flaggedBy: 'User: Sarah Wilson',
          flagReason: 'Suspicious salary claims',
          createdAt: '2025-09-18T14:20:00Z',
          flaggedAt: '2025-09-19T09:15:00Z',
          priority: 'High',
          category: 'Jobs',
          metadata: {
            salary: '$150,000 - $200,000',
            location: 'San Francisco, CA',
            type: 'Full-time'
          }
        },
        {
          id: 3,
          type: 'profile',
          title: 'User Profile: Michael Johnson',
          description: 'Alumni profile claiming false credentials and work experience.',
          author: 'Michael Johnson',
          authorId: 78,
          status: 'under_review',
          flaggedBy: 'Alumni Verification Team',
          flagReason: 'False credentials reported',
          createdAt: '2025-09-17T08:45:00Z',
          flaggedAt: '2025-09-18T16:30:00Z',
          priority: 'High',
          category: 'Profiles',
          metadata: {
            claimedCompany: 'Google',
            claimedPosition: 'Senior Director',
            graduationYear: 2015
          }
        },
        {
          id: 4,
          type: 'message',
          title: 'Inappropriate Direct Message',
          description: 'Message contains harassment and inappropriate language directed at another user.',
          author: 'Anonymous User',
          authorId: 99,
          status: 'pending',
          flaggedBy: 'User: Alice Brown',
          flagReason: 'Harassment and inappropriate content',
          createdAt: '2025-09-19T16:20:00Z',
          flaggedAt: '2025-09-19T16:25:00Z',
          priority: 'High',
          category: 'Messages',
          metadata: {
            recipient: 'Alice Brown',
            messageType: 'Direct Message'
          }
        },
        {
          id: 5,
          type: 'event',
          title: 'Class of 2020 Reunion',
          description: 'Annual reunion for the Class of 2020. Food, drinks, and entertainment provided.',
          author: 'Alumni Committee',
          authorId: 23,
          status: 'approved',
          flaggedBy: null,
          flagReason: null,
          createdAt: '2025-09-15T12:00:00Z',
          flaggedAt: null,
          priority: 'Low',
          category: 'Events',
          metadata: {
            location: 'Campus Alumni Center',
            date: '2025-11-20',
            expectedAttendees: 200
          }
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = contentItems;

    // Filter by tab (status)
    if (currentTab === 1) {
      filtered = filtered.filter(item => item.status === 'pending');
    } else if (currentTab === 2) {
      filtered = filtered.filter(item => item.status === 'flagged');
    } else if (currentTab === 3) {
      filtered = filtered.filter(item => item.status === 'under_review');
    } else if (currentTab === 4) {
      filtered = filtered.filter(item => item.status === 'approved');
    } else if (currentTab === 5) {
      filtered = filtered.filter(item => item.status === 'rejected');
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (typeFilter !== 'all') {
      filtered = filtered.filter(item => item.type === typeFilter);
    }

    // Filter by status (additional filter)
    if (statusFilter !== 'all') {
      filtered = filtered.filter(item => item.status === statusFilter);
    }

    setFilteredItems(filtered);
  };

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
    setPage(0);
  };

  const handleModerationAction = async (action, itemId, note = '') => {
    try {
      const payload = { action, note };
      await api.post(`/admin/moderation/${itemId}`, payload);
      
      await fetchContentItems();
      setSnackbar({ 
        open: true, 
        message: `Content ${action} successfully`, 
        severity: 'success' 
      });
    } catch (error) {
      setSnackbar({ 
        open: true, 
        message: `Failed to ${action} content`, 
        severity: 'error' 
      });
    }
    setActionMenuAnchor(null);
    setDialogOpen(false);
    setModerationNote('');
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setDialogOpen(true);
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      pending: { color: 'warning', label: 'Pending Review' },
      flagged: { color: 'error', label: 'Flagged' },
      under_review: { color: 'info', label: 'Under Review' },
      approved: { color: 'success', label: 'Approved' },
      rejected: { color: 'error', label: 'Rejected' }
    };
    
    const config = statusConfig[status] || { color: 'default', label: status };
    return <Chip label={config.label} size="small" color={config.color} />;
  };

  const getPriorityChip = (priority) => {
    const color = priority === 'High' ? 'error' : priority === 'Medium' ? 'warning' : 'default';
    return <Chip label={priority} size="small" color={color} variant="outlined" />;
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'event': return <Event />;
      case 'job': return <Work />;
      case 'message': return <Message />;
      case 'profile': return <Person />;
      default: return <Assignment />;
    }
  };

  const tabLabels = ['All Content', 'Pending', 'Flagged', 'Under Review', 'Approved', 'Rejected'];
  const tabCounts = [
    contentItems.length,
    contentItems.filter(item => item.status === 'pending').length,
    contentItems.filter(item => item.status === 'flagged').length,
    contentItems.filter(item => item.status === 'under_review').length,
    contentItems.filter(item => item.status === 'approved').length,
    contentItems.filter(item => item.status === 'rejected').length
  ];

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Content Moderation
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Review and moderate user-generated content
          </Typography>
        </Box>
        <Box>
          <Button
            variant="outlined"
            startIcon={<FilterList />}
            sx={{ mr: 1 }}
          >
            Advanced Filters
          </Button>
          <Button
            variant="contained"
            startIcon={<Assignment />}
          >
            Moderation Rules
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Search content"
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
              <InputLabel>Content Type</InputLabel>
              <Select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                label="Content Type"
              >
                <MenuItem value="all">All Types</MenuItem>
                <MenuItem value="event">Events</MenuItem>
                <MenuItem value="job">Jobs</MenuItem>
                <MenuItem value="profile">Profiles</MenuItem>
                <MenuItem value="message">Messages</MenuItem>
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
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="flagged">Flagged</MenuItem>
                <MenuItem value="under_review">Under Review</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControlLabel
              control={<Switch />}
              label="High Priority Only"
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={currentTab} onChange={handleTabChange} variant="scrollable">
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

      {/* Content Table */}
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Content</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Author</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Flagged Date</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredItems
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        {getTypeIcon(item.type)}
                        <Box ml={2}>
                          <Typography variant="body2" fontWeight="medium">
                            {item.title}
                          </Typography>
                          <Typography variant="caption" color="textSecondary" noWrap>
                            {item.description.substring(0, 60)}...
                          </Typography>
                          {item.flagReason && (
                            <Box mt={0.5}>
                              <Chip 
                                label={item.flagReason} 
                                size="small" 
                                color="warning" 
                                variant="outlined"
                                icon={<Flag />}
                              />
                            </Box>
                          )}
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {item.author}
                      </Typography>
                      {item.flaggedBy && (
                        <Typography variant="caption" color="textSecondary">
                          Flagged by: {item.flaggedBy}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {getStatusChip(item.status)}
                    </TableCell>
                    <TableCell>
                      {getPriorityChip(item.priority)}
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption">
                        {item.flaggedAt 
                          ? new Date(item.flaggedAt).toLocaleDateString()
                          : '-'
                        }
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <IconButton 
                        size="small"
                        onClick={() => handleViewDetails(item)}
                      >
                        <Visibility />
                      </IconButton>
                      {item.status !== 'approved' && item.status !== 'rejected' && (
                        <>
                          <IconButton 
                            size="small"
                            color="success"
                            onClick={() => handleModerationAction('approve', item.id)}
                          >
                            <CheckCircle />
                          </IconButton>
                          <IconButton 
                            size="small"
                            color="error"
                            onClick={() => handleModerationAction('reject', item.id)}
                          >
                            <Cancel />
                          </IconButton>
                        </>
                      )}
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          setSelectedItem(item);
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
          count={filteredItems.length}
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
        <MenuItem onClick={() => handleModerationAction('approve', selectedItem?.id)}>
          <CheckCircle sx={{ mr: 1 }} /> Approve
        </MenuItem>
        <MenuItem onClick={() => handleModerationAction('reject', selectedItem?.id)}>
          <Cancel sx={{ mr: 1 }} /> Reject
        </MenuItem>
        <MenuItem onClick={() => handleModerationAction('flag', selectedItem?.id)}>
          <Flag sx={{ mr: 1 }} /> Flag for Review
        </MenuItem>
        <MenuItem onClick={() => handleModerationAction('hide', selectedItem?.id)}>
          <VisibilityOff sx={{ mr: 1 }} /> Hide Content
        </MenuItem>
        <MenuItem onClick={() => handleModerationAction('ban_user', selectedItem?.authorId)} sx={{ color: 'error.main' }}>
          <Block sx={{ mr: 1 }} /> Ban User
        </MenuItem>
      </Menu>

      {/* Content Details Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          Content Details - {selectedItem?.title}
        </DialogTitle>
        <DialogContent>
          {selectedItem && (
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <Box display="flex" gap={2} mb={2}>
                  {getStatusChip(selectedItem.status)}
                  {getPriorityChip(selectedItem.priority)}
                  <Chip
                    label={selectedItem.type.charAt(0).toUpperCase() + selectedItem.type.slice(1)}
                    size="small"
                    variant="outlined"
                  />
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" gutterBottom>Author</Typography>
                <Typography variant="body2">{selectedItem.author}</Typography>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" gutterBottom>Created Date</Typography>
                <Typography variant="body2">
                  {new Date(selectedItem.createdAt).toLocaleString()}
                </Typography>
              </Grid>
              
              {selectedItem.flaggedBy && (
                <>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" gutterBottom>Flagged By</Typography>
                    <Typography variant="body2">{selectedItem.flaggedBy}</Typography>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" gutterBottom>Flag Reason</Typography>
                    <Typography variant="body2">{selectedItem.flagReason}</Typography>
                  </Grid>
                </>
              )}
              
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>Description</Typography>
                <Typography variant="body2" sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                  {selectedItem.description}
                </Typography>
              </Grid>
              
              {selectedItem.metadata && (
                <Grid item xs={12}>
                  <Typography variant="subtitle2" gutterBottom>Additional Information</Typography>
                  <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                    {Object.entries(selectedItem.metadata).map(([key, value]) => (
                      <Typography key={key} variant="body2">
                        <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {value}
                      </Typography>
                    ))}
                  </Box>
                </Grid>
              )}
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Moderation Note"
                  multiline
                  rows={3}
                  value={moderationNote}
                  onChange={(e) => setModerationNote(e.target.value)}
                  placeholder="Add a note for this moderation action..."
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>
            Close
          </Button>
          {selectedItem && selectedItem.status !== 'approved' && selectedItem.status !== 'rejected' && (
            <>
              <Button 
                onClick={() => handleModerationAction('reject', selectedItem.id, moderationNote)}
                color="error"
              >
                Reject
              </Button>
              <Button 
                onClick={() => handleModerationAction('approve', selectedItem.id, moderationNote)}
                variant="contained"
                color="success"
              >
                Approve
              </Button>
            </>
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

export default ContentModeration;