import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Events = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Events & Reunions
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Coming soon - Event management system
        </Typography>
      </Box>
    </Container>
  );
};

export default Events;