import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Button, Alert, Paper } from '@mui/material';
import VideoPlayer from '../components/VideoPlayer';
import { getRtspUrl, getOverlays, setRtspUrl } from '../services/api';

const LivestreamPage = () => {
  const [rtspUrl, setRtspUrl] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [activeOverlays, setActiveOverlays] = useState([]);
  const [allOverlays, setAllOverlays] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch default RTSP URL from backend
        const url = await getRtspUrl();
        setRtspUrl(url);
        setCustomUrl(url);
        
        // Fetch all saved overlays
        const overlays = await getOverlays();
        setAllOverlays(overlays);

        // Load active overlays from localStorage (populated via Overlay Settings Apply)
        const saved = JSON.parse(localStorage.getItem('activeOverlays') || '[]');
        setActiveOverlays(Array.isArray(saved) ? saved : []);
      } catch (err) {
        console.error('Error fetching initial data:', err);
        setError('Failed to load initial data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  // Sync active overlays if localStorage is updated elsewhere (e.g., Overlay Settings page)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'activeOverlays') {
        try {
          const saved = JSON.parse(e.newValue || '[]');
          setActiveOverlays(Array.isArray(saved) ? saved : []);
        } catch {
          // ignore parse errors
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleUrlChange = (e) => {
    setCustomUrl(e.target.value);
  };

  const handleUrlSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      await setRtspUrl(customUrl);
      // Reflect current input as selected RTSP URL
      setRtspUrl(customUrl);
    } catch (err) {
      console.error('Failed to set RTSP URL:', err);
      setError('Failed to update stream URL. Please verify the RTSP link.');
    }
  };

  const handleApplyOverlay = (overlay) => {
    // Check if overlay is already active
    const isActive = activeOverlays.some(active => active._id === overlay._id);
    
    if (isActive) {
      // Remove overlay if already active
      const next = activeOverlays.filter(active => active._id !== overlay._id);
      setActiveOverlays(next);
      localStorage.setItem('activeOverlays', JSON.stringify(next));
    } else {
      // Add overlay to active overlays
      const next = [...activeOverlays, overlay];
      setActiveOverlays(next);
      localStorage.setItem('activeOverlays', JSON.stringify(next));
    }
  };

  const handleClearOverlays = () => {
    setActiveOverlays([]);
    localStorage.setItem('activeOverlays', JSON.stringify([]));
  };

  return (
    <Box sx={{ maxWidth: '1200px', mx: 'auto', mt: 3 }}>
      <Typography variant="h4" gutterBottom>
        RTSP Livestream Viewer
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      <Box sx={{ mb: 4 }}>
        <VideoPlayer rtspUrl={rtspUrl} overlays={activeOverlays} />
      </Box>
      
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          RTSP Stream URL
        </Typography>
        <Box component="form" onSubmit={handleUrlSubmit} sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            label="RTSP URL"
            value={customUrl}
            onChange={handleUrlChange}
            placeholder="rtsp://example.com/stream"
            variant="outlined"
          />
          <Button type="submit" variant="contained" color="primary">
            Apply
          </Button>
        </Box>
      </Paper>
      
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            Active Overlays ({activeOverlays.length})
          </Typography>
          <Button 
            variant="outlined" 
            color="error" 
            onClick={handleClearOverlays}
            disabled={activeOverlays.length === 0}
          >
            Clear All
          </Button>
        </Box>
        
        {activeOverlays.length === 0 ? (
          <Typography color="text.secondary">
            No active overlays. Add overlays from the Overlay Settings page.
          </Typography>
        ) : (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {activeOverlays.map(overlay => (
              <Box 
                key={overlay._id} 
                sx={{ 
                  p: 1, 
                  border: '1px solid', 
                  borderColor: 'divider',
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Typography variant="body2">
                  {overlay.type === 'text' ? 
                    `Text: "${overlay.content.substring(0, 20)}${overlay.content.length > 20 ? '...' : ''}"` : 
                    'Image Overlay'}
                </Typography>
                <Button 
                  size="small" 
                  color="error" 
                  onClick={() => handleApplyOverlay(overlay)}
                  sx={{ ml: 1 }}
                >
                  Remove
                </Button>
              </Box>
            ))}
          </Box>
        )}
      </Paper>

      {/* Saved Overlays List */}
      <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Saved Overlays ({allOverlays.length})
        </Typography>
        {allOverlays.length === 0 ? (
          <Typography color="text.secondary">
            No saved overlays. Create some in the Overlay Settings page.
          </Typography>
        ) : (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {allOverlays.map(overlay => {
              const isActive = activeOverlays.some(o => o._id === overlay._id);
              return (
                <Box
                  key={overlay._id}
                  sx={{
                    p: 1,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <Typography variant="body2" sx={{ mr: 1 }}>
                    {overlay.type === 'text'
                      ? `Text: "${overlay.content.substring(0, 20)}${overlay.content.length > 20 ? '...' : ''}"`
                      : 'Image Overlay'}
                  </Typography>
                  <Button
                    size="small"
                    variant="contained"
                    color={isActive ? 'success' : 'primary'}
                    onClick={() => handleApplyOverlay(overlay)}
                  >
                    {isActive ? 'Remove' : 'Apply'}
                  </Button>
                </Box>
              );
            })}
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default LivestreamPage;