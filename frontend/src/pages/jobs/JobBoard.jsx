import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const JobBoard = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Job Board & Career Services
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Coming soon - Job posting and career management system
        </Typography>
      </Box>
    </Container>
  );
};

export default JobBoard;