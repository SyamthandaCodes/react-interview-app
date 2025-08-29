import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Container, Typography, Box, Button, Paper } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const type = location.state?.type || 'user';

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const url = type === 'user'
          ? `https://jsonplaceholder.typicode.com/users/${id}`
          : `https://jsonplaceholder.typicode.com/posts/${id}`;

        const response = await fetch(url);
        const data = await response.json();
        setItem(data);
      } catch (error) {
        console.error('Error fetching item:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id, type]);

  if (loading) return <Container><Typography>Loading...</Typography></Container>;
  if (!item) return <Container><Typography>Item not found</Typography></Container>;

  return (
    <Container>
      <Box sx={{ my: 4 }}>
        <Button onClick={() => navigate('/main')} startIcon={<ArrowBackIcon />} sx={{ mb: 3 }}>
          Back to Main
        </Button>

        <Paper elevation={3} sx={{ p: 4 }}>
          {type === 'user' ? (
            <>
              <Typography variant="h4" gutterBottom>{item.name}</Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>{item.username}</Typography>
              <Typography paragraph><strong>Email:</strong> {item.email}</Typography>
              <Typography paragraph><strong>Phone:</strong> {item.phone}</Typography>
              <Typography paragraph><strong>Website:</strong> {item.website}</Typography>
              <Typography paragraph><strong>Address:</strong> {item.address.street}, {item.address.city}</Typography>
              <Typography paragraph><strong>Company:</strong> {item.company.name}</Typography>
            </>
          ) : (
            <>
              <Typography variant="h4" gutterBottom>{item.title}</Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>Post ID: {item.id}</Typography>
              <Typography paragraph><strong>User ID:</strong> {item.userId}</Typography>
              <Typography paragraph>{item.body}</Typography>
            </>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default Detail;