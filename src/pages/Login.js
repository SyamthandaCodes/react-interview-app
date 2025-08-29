import React, { useState } from 'react';
import { Container, Paper, Typography, Box, TextField, Button, Alert } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const validatePhoneNumber = (phone) => /^\+254\d{9}$/.test(phone);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!phoneNumber) {
      setError('Phone number is required');
      return;
    }

    if (!validatePhoneNumber(phoneNumber)) {
      setError('Phone number must start with +254 followed by 9 digits');
      return;
    }

    if (phoneNumber === '+254712345678') {
      login();
      navigate('/main');
    } else {
      setError('Invalid phone number. Use +254712345678 for demo');
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ padding: 4, width: '100%' }}>
          <Typography component="h1" variant="h4" align="center" gutterBottom>Login</Typography>
          <Typography variant="body2" align="center" sx={{ mb: 3 }}>Use +254712345678 for demo purposes</Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <TextField fullWidth label="Phone Number" variant="outlined" value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)} placeholder="+254712345678" sx={{ mb: 2 }} />
            <Button type="submit" variant="contained" fullWidth size="large">Login</Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;