import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          RTSP Livestream Viewer
        </Typography>
        <Box>
          <Button color="inherit" component={RouterLink} to="/">
            Livestream
          </Button>
          <Button color="inherit" component={RouterLink} to="/settings">
            Overlay Settings
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;