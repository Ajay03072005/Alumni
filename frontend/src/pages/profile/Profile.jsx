import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Profile = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Profile Management
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Coming soon - User profile management system
        </Typography>
      </Box>
    </Container>
  );
};

export default Profile;