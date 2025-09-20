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
  TextField,
  Switch,
  FormControl,
  FormControlLabel,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Settings,
  Security,
  Notifications,
  Email,
  Cloud,
  Backup,
  Update,
  Lock,
  Shield,
  Warning,
  Info,
  Save,
  Refresh,
  ExpandMore,
  Storage,
  NetworkCheck,
  Timer,
  ColorLens,
  Language,
  Public
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const SystemSettings = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState('');

  const [settings, setSettings] = useState({
    general: {
      siteName: 'Alumni Association Platform',
      siteDescription: 'Connect with your fellow alumni and students',
      contactEmail: 'admin@alumni.edu',
      supportEmail: 'support@alumni.edu',
      timezone: 'America/New_York',
      language: 'en',
      maintenanceMode: false,
      registrationOpen: true,
      requireEmailVerification: true,
      allowGuestAccess: false
    },
    security: {
      passwordMinLength: 8,
      passwordRequireSpecialChars: true,
      passwordRequireNumbers: true,
      passwordRequireUppercase: true,
      sessionTimeout: 120, // minutes
      maxLoginAttempts: 5,
      lockoutDuration: 30, // minutes
      twoFactorAuthRequired: false,
      allowedEmailDomains: ['alumni.edu', 'student.edu'],
      ipWhitelist: [],
      enableRecaptcha: true
    },
    notifications: {
      emailNotifications: true,
      pushNotifications: true,
      smsNotifications: false,
      weeklyDigest: true,
      eventReminders: true,
      jobAlerts: true,
      systemAlerts: true,
      marketingEmails: false,
      notificationRetention: 90 // days
    },
    privacy: {
      profileVisibility: 'members',
      allowSearchEngineIndexing: false,
      showGraduationYear: true,
      showEmploymentInfo: true,
      allowDirectMessages: true,
      requireConsentForAnalytics: true,
      dataRetentionPeriod: 2555, // days (7 years)
      anonymizeAfterDeletion: true
    },
    features: {
      jobBoard: true,
      eventManagement: true,
      mentorshipProgram: true,
      alumniDirectory: true,
      messaging: true,
      forums: false,
      newsUpdates: true,
      donations: false,
      marketplace: false,
      careerServices: true
    },
    integrations: {
      linkedinIntegration: false,
      googleCalendar: true,
      zoomIntegration: true,
      paymentGateway: 'stripe',
      emailProvider: 'sendgrid',
      analyticsProvider: 'google',
      cloudStorage: 'aws',
      smsProvider: 'twilio'
    }
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/settings');
      setSettings({ ...settings, ...response.data });
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const handleSaveSettings = async (category = null) => {
    try {
      const payload = category ? { [category]: settings[category] } : settings;
      await api.put('/admin/settings', payload);
      
      setSnackbar({
        open: true,
        message: 'Settings saved successfully',
        severity: 'success'
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Failed to save settings',
        severity: 'error'
      });
    }
  };

  const handleSystemAction = async (action) => {
    try {
      await api.post(`/admin/system/${action}`);
      setSnackbar({
        open: true,
        message: `${action.charAt(0).toUpperCase() + action.slice(1)} completed successfully`,
        severity: 'success'
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: `Failed to ${action}`,
        severity: 'error'
      });
    }
    setDialogOpen(false);
  };

  const openActionDialog = (type) => {
    setDialogType(type);
    setDialogOpen(true);
  };

  const TabPanel = ({ children, value, index }) => (
    <Box role="tabpanel" hidden={value !== index} sx={{ mt: 3 }}>
      {value === index && children}
    </Box>
  );

  const SettingCard = ({ title, description, children, onSave }) => (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box>
            <Typography variant="h6" gutterBottom>{title}</Typography>
            <Typography variant="body2" color="textSecondary">{description}</Typography>
          </Box>
          {onSave && (
            <Button
              variant="outlined"
              startIcon={<Save />}
              onClick={onSave}
              size="small"
            >
              Save
            </Button>
          )}
        </Box>
        <Divider sx={{ my: 2 }} />
        {children}
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            System Settings
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Configure platform settings and system preferences
          </Typography>
        </Box>
        <Box>
          <Button
            variant="outlined"
            startIcon={<Backup />}
            onClick={() => openActionDialog('backup')}
            sx={{ mr: 1 }}
          >
            Backup System
          </Button>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={() => handleSaveSettings()}
          >
            Save All Changes
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={currentTab} onChange={(e, newValue) => setCurrentTab(newValue)} variant="scrollable">
          <Tab label="General" icon={<Settings />} />
          <Tab label="Security" icon={<Security />} />
          <Tab label="Notifications" icon={<Notifications />} />
          <Tab label="Privacy" icon={<Shield />} />
          <Tab label="Features" icon={<Public />} />
          <Tab label="Integrations" icon={<Cloud />} />
        </Tabs>
      </Paper>

      {/* General Settings */}
      <TabPanel value={currentTab} index={0}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <SettingCard 
              title="Basic Information" 
              description="Configure basic platform information"
              onSave={() => handleSaveSettings('general')}
            >
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Site Name"
                    value={settings.general.siteName}
                    onChange={(e) => handleSettingChange('general', 'siteName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Timezone</InputLabel>
                    <Select
                      value={settings.general.timezone}
                      onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
                      label="Timezone"
                    >
                      <MenuItem value="America/New_York">Eastern Time</MenuItem>
                      <MenuItem value="America/Chicago">Central Time</MenuItem>
                      <MenuItem value="America/Denver">Mountain Time</MenuItem>
                      <MenuItem value="America/Los_Angeles">Pacific Time</MenuItem>
                      <MenuItem value="UTC">UTC</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Site Description"
                    multiline
                    rows={3}
                    value={settings.general.siteDescription}
                    onChange={(e) => handleSettingChange('general', 'siteDescription', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Contact Email"
                    type="email"
                    value={settings.general.contactEmail}
                    onChange={(e) => handleSettingChange('general', 'contactEmail', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Support Email"
                    type="email"
                    value={settings.general.supportEmail}
                    onChange={(e) => handleSettingChange('general', 'supportEmail', e.target.value)}
                  />
                </Grid>
              </Grid>
            </SettingCard>

            <SettingCard 
              title="Platform Access" 
              description="Control who can access and register on the platform"
            >
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.general.registrationOpen}
                        onChange={(e) => handleSettingChange('general', 'registrationOpen', e.target.checked)}
                      />
                    }
                    label="Allow new user registration"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.general.requireEmailVerification}
                        onChange={(e) => handleSettingChange('general', 'requireEmailVerification', e.target.checked)}
                      />
                    }
                    label="Require email verification for new accounts"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.general.allowGuestAccess}
                        onChange={(e) => handleSettingChange('general', 'allowGuestAccess', e.target.checked)}
                      />
                    }
                    label="Allow guest access to public content"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.general.maintenanceMode}
                        onChange={(e) => handleSettingChange('general', 'maintenanceMode', e.target.checked)}
                      />
                    }
                    label="Maintenance mode (disable public access)"
                  />
                </Grid>
              </Grid>
            </SettingCard>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  <Timer sx={{ mr: 1, verticalAlign: 'middle' }} />
                  System Status
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemIcon>
                      <NetworkCheck color="success" />
                    </ListItemIcon>
                    <ListItemText primary="Server Status" secondary="Online" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Storage color="success" />
                    </ListItemIcon>
                    <ListItemText primary="Database" secondary="Connected" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Storage color="warning" />
                    </ListItemIcon>
                    <ListItemText primary="Storage" secondary="85% Used" />
                  </ListItem>
                </List>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Refresh />}
                  sx={{ mt: 2 }}
                >
                  Check System Health
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Security Settings */}
      <TabPanel value={currentTab} index={1}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <SettingCard 
              title="Password Policy" 
              description="Configure password requirements for user accounts"
              onSave={() => handleSaveSettings('security')}
            >
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Minimum Password Length"
                    type="number"
                    value={settings.security.passwordMinLength}
                    onChange={(e) => handleSettingChange('security', 'passwordMinLength', parseInt(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Max Login Attempts"
                    type="number"
                    value={settings.security.maxLoginAttempts}
                    onChange={(e) => handleSettingChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.security.passwordRequireSpecialChars}
                        onChange={(e) => handleSettingChange('security', 'passwordRequireSpecialChars', e.target.checked)}
                      />
                    }
                    label="Require special characters"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.security.passwordRequireNumbers}
                        onChange={(e) => handleSettingChange('security', 'passwordRequireNumbers', e.target.checked)}
                      />
                    }
                    label="Require numbers"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.security.passwordRequireUppercase}
                        onChange={(e) => handleSettingChange('security', 'passwordRequireUppercase', e.target.checked)}
                      />
                    }
                    label="Require uppercase letters"
                  />
                </Grid>
              </Grid>
            </SettingCard>
          </Grid>

          <Grid item xs={12} md={6}>
            <SettingCard 
              title="Authentication & Access" 
              description="Configure authentication settings and access controls"
            >
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Session Timeout (minutes)"
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Lockout Duration (minutes)"
                    type="number"
                    value={settings.security.lockoutDuration}
                    onChange={(e) => handleSettingChange('security', 'lockoutDuration', parseInt(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.security.twoFactorAuthRequired}
                        onChange={(e) => handleSettingChange('security', 'twoFactorAuthRequired', e.target.checked)}
                      />
                    }
                    label="Require two-factor authentication"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.security.enableRecaptcha}
                        onChange={(e) => handleSettingChange('security', 'enableRecaptcha', e.target.checked)}
                      />
                    }
                    label="Enable reCAPTCHA verification"
                  />
                </Grid>
              </Grid>
            </SettingCard>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Notification Settings */}
      <TabPanel value={currentTab} index={2}>
        <SettingCard 
          title="Notification Preferences" 
          description="Configure system-wide notification settings"
          onSave={() => handleSaveSettings('notifications')}
        >
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>Notification Channels</Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications.emailNotifications}
                    onChange={(e) => handleSettingChange('notifications', 'emailNotifications', e.target.checked)}
                  />
                }
                label="Email notifications"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications.pushNotifications}
                    onChange={(e) => handleSettingChange('notifications', 'pushNotifications', e.target.checked)}
                  />
                }
                label="Push notifications"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications.smsNotifications}
                    onChange={(e) => handleSettingChange('notifications', 'smsNotifications', e.target.checked)}
                  />
                }
                label="SMS notifications"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>Notification Types</Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications.weeklyDigest}
                    onChange={(e) => handleSettingChange('notifications', 'weeklyDigest', e.target.checked)}
                  />
                }
                label="Weekly digest emails"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications.eventReminders}
                    onChange={(e) => handleSettingChange('notifications', 'eventReminders', e.target.checked)}
                  />
                }
                label="Event reminders"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications.jobAlerts}
                    onChange={(e) => handleSettingChange('notifications', 'jobAlerts', e.target.checked)}
                  />
                }
                label="Job alerts"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications.systemAlerts}
                    onChange={(e) => handleSettingChange('notifications', 'systemAlerts', e.target.checked)}
                  />
                }
                label="System alerts"
              />
            </Grid>
          </Grid>
        </SettingCard>
      </TabPanel>

      {/* Privacy Settings */}
      <TabPanel value={currentTab} index={3}>
        <SettingCard 
          title="Privacy & Data Protection" 
          description="Configure privacy settings and data protection policies"
          onSave={() => handleSaveSettings('privacy')}
        >
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Default Profile Visibility</InputLabel>
                <Select
                  value={settings.privacy.profileVisibility}
                  onChange={(e) => handleSettingChange('privacy', 'profileVisibility', e.target.value)}
                  label="Default Profile Visibility"
                >
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="members">Members Only</MenuItem>
                  <MenuItem value="private">Private</MenuItem>
                </Select>
              </FormControl>

              <FormControlLabel
                control={
                  <Switch
                    checked={settings.privacy.allowSearchEngineIndexing}
                    onChange={(e) => handleSettingChange('privacy', 'allowSearchEngineIndexing', e.target.checked)}
                  />
                }
                label="Allow search engine indexing"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.privacy.showGraduationYear}
                    onChange={(e) => handleSettingChange('privacy', 'showGraduationYear', e.target.checked)}
                  />
                }
                label="Show graduation year by default"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.privacy.showEmploymentInfo}
                    onChange={(e) => handleSettingChange('privacy', 'showEmploymentInfo', e.target.checked)}
                  />
                }
                label="Show employment information by default"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Data Retention Period (days)"
                type="number"
                value={settings.privacy.dataRetentionPeriod}
                onChange={(e) => handleSettingChange('privacy', 'dataRetentionPeriod', parseInt(e.target.value))}
                sx={{ mb: 3 }}
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={settings.privacy.allowDirectMessages}
                    onChange={(e) => handleSettingChange('privacy', 'allowDirectMessages', e.target.checked)}
                  />
                }
                label="Allow direct messages between users"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.privacy.requireConsentForAnalytics}
                    onChange={(e) => handleSettingChange('privacy', 'requireConsentForAnalytics', e.target.checked)}
                  />
                }
                label="Require consent for analytics tracking"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.privacy.anonymizeAfterDeletion}
                    onChange={(e) => handleSettingChange('privacy', 'anonymizeAfterDeletion', e.target.checked)}
                  />
                }
                label="Anonymize data after account deletion"
              />
            </Grid>
          </Grid>
        </SettingCard>
      </TabPanel>

      {/* Features Settings */}
      <TabPanel value={currentTab} index={4}>
        <SettingCard 
          title="Platform Features" 
          description="Enable or disable platform features"
          onSave={() => handleSaveSettings('features')}
        >
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>Core Features</Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.jobBoard}
                    onChange={(e) => handleSettingChange('features', 'jobBoard', e.target.checked)}
                  />
                }
                label="Job Board"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.eventManagement}
                    onChange={(e) => handleSettingChange('features', 'eventManagement', e.target.checked)}
                  />
                }
                label="Event Management"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.mentorshipProgram}
                    onChange={(e) => handleSettingChange('features', 'mentorshipProgram', e.target.checked)}
                  />
                }
                label="Mentorship Program"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.alumniDirectory}
                    onChange={(e) => handleSettingChange('features', 'alumniDirectory', e.target.checked)}
                  />
                }
                label="Alumni Directory"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.messaging}
                    onChange={(e) => handleSettingChange('features', 'messaging', e.target.checked)}
                  />
                }
                label="Messaging System"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>Additional Features</Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.forums}
                    onChange={(e) => handleSettingChange('features', 'forums', e.target.checked)}
                  />
                }
                label="Discussion Forums"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.newsUpdates}
                    onChange={(e) => handleSettingChange('features', 'newsUpdates', e.target.checked)}
                  />
                }
                label="News & Updates"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.donations}
                    onChange={(e) => handleSettingChange('features', 'donations', e.target.checked)}
                  />
                }
                label="Donation System"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.marketplace}
                    onChange={(e) => handleSettingChange('features', 'marketplace', e.target.checked)}
                  />
                }
                label="Alumni Marketplace"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.features.careerServices}
                    onChange={(e) => handleSettingChange('features', 'careerServices', e.target.checked)}
                  />
                }
                label="Career Services"
              />
            </Grid>
          </Grid>
        </SettingCard>
      </TabPanel>

      {/* Integrations Settings */}
      <TabPanel value={currentTab} index={5}>
        <SettingCard 
          title="Third-Party Integrations" 
          description="Configure external service integrations"
          onSave={() => handleSaveSettings('integrations')}
        >
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>Social & Professional</Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.integrations.linkedinIntegration}
                    onChange={(e) => handleSettingChange('integrations', 'linkedinIntegration', e.target.checked)}
                  />
                }
                label="LinkedIn Integration"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.integrations.googleCalendar}
                    onChange={(e) => handleSettingChange('integrations', 'googleCalendar', e.target.checked)}
                  />
                }
                label="Google Calendar"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.integrations.zoomIntegration}
                    onChange={(e) => handleSettingChange('integrations', 'zoomIntegration', e.target.checked)}
                  />
                }
                label="Zoom Integration"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>Service Providers</Typography>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Payment Gateway</InputLabel>
                <Select
                  value={settings.integrations.paymentGateway}
                  onChange={(e) => handleSettingChange('integrations', 'paymentGateway', e.target.value)}
                  label="Payment Gateway"
                >
                  <MenuItem value="stripe">Stripe</MenuItem>
                  <MenuItem value="paypal">PayPal</MenuItem>
                  <MenuItem value="square">Square</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Email Provider</InputLabel>
                <Select
                  value={settings.integrations.emailProvider}
                  onChange={(e) => handleSettingChange('integrations', 'emailProvider', e.target.value)}
                  label="Email Provider"
                >
                  <MenuItem value="sendgrid">SendGrid</MenuItem>
                  <MenuItem value="mailgun">Mailgun</MenuItem>
                  <MenuItem value="ses">Amazon SES</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Cloud Storage</InputLabel>
                <Select
                  value={settings.integrations.cloudStorage}
                  onChange={(e) => handleSettingChange('integrations', 'cloudStorage', e.target.value)}
                  label="Cloud Storage"
                >
                  <MenuItem value="aws">Amazon S3</MenuItem>
                  <MenuItem value="gcp">Google Cloud Storage</MenuItem>
                  <MenuItem value="azure">Azure Blob Storage</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </SettingCard>
      </TabPanel>

      {/* Action Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>
          {dialogType === 'backup' ? 'System Backup' : 'System Action'}
        </DialogTitle>
        <DialogContent>
          <Typography>
            {dialogType === 'backup' 
              ? 'This will create a full system backup including database and uploaded files. This may take several minutes.'
              : `Are you sure you want to ${dialogType} the system?`
            }
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={() => handleSystemAction(dialogType)} 
            variant="contained"
            color={dialogType === 'backup' ? 'primary' : 'warning'}
          >
            {dialogType === 'backup' ? 'Start Backup' : 'Confirm'}
          </Button>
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

export default SystemSettings;