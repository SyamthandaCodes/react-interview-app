import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Card, CardContent, CardActions, Button, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';

const Main = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Failed to fetch users');
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError('Failed to load users. Please try again later.');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Container>
        <Typography variant="h6" sx={{ textAlign: 'center', mt: 4 }}>Loading users...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Typography color="error" sx={{ textAlign: 'center', mt: 4 }}>{error}</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center', fontWeight: 'bold' }}>
          User Directory
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 3 }}>
          Browse and search through user information
        </Typography>

        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search users by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
          }}
          sx={{ mb: 4 }}
        />

        {filteredUsers.length === 0 ? (
          <Typography variant="h6" sx={{ textAlign: 'center', mt: 4 }}>
            {searchTerm ? 'No users found matching your search' : 'No users available'}
          </Typography>
        ) : (
          <Box>
            {filteredUsers.map(user => (
              <Card key={user.id} sx={{ mb: 2, '&:hover': { boxShadow: 3 } }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'medium' }}>
                    {user.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    📧 {user.email}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    📞 {user.phone}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    onClick={() => navigate(`/detail/${user.id}`, { state: { type: 'user' } })}
                    variant="outlined"
                  >
                    View Details
                  </Button>
                </CardActions>
              </Card>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default Main;