import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Grid, Button, Alert, CircularProgress } from '@mui/material';
import OverlayForm from '../components/OverlayForm';
import OverlayCard from '../components/OverlayCard';
import { getOverlays, createOverlay, updateOverlay, deleteOverlay } from '../services/api';

const OverlaySettingsPage = () => {
  const [overlays, setOverlays] = useState([]);
  const [editingOverlay, setEditingOverlay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    fetchOverlays();
  }, []);

  const fetchOverlays = async () => {
    try {
      setLoading(true);
      const data = await getOverlays();
      setOverlays(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching overlays:', err);
      setError('Failed to load overlays. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOverlay = async (overlayData) => {
    try {
      setLoading(true);
      const newOverlay = await createOverlay(overlayData);
      setOverlays([...overlays, newOverlay]);
      setSuccess('Overlay created successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Error creating overlay:', err);
      setError('Failed to create overlay. Please try again.');
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOverlay = async (id, overlayData) => {
    try {
      setLoading(true);
      const updatedOverlay = await updateOverlay(id, overlayData);
      setOverlays(overlays.map(overlay =>
        overlay._id === id ? updatedOverlay : overlay
      ));
      setEditingOverlay(null);
      setSuccess('Overlay updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Error updating overlay:', err);
      setError('Failed to update overlay. Please try again.');
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOverlay = async (id) => {
    try {
      setLoading(true);
      await deleteOverlay(id);
      setOverlays(overlays.filter(overlay => overlay._id !== id));
      setSuccess('Overlay deleted successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Error deleting overlay:', err);
      setError('Failed to delete overlay. Please try again.');
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleEditOverlay = (overlay) => {
    setEditingOverlay(overlay);
  };

  const handleCancelEdit = () => {
    setEditingOverlay(null);
  };

  // Toggle overlay in localStorage so Livestream page can read active overlays
  const handleApplyOverlay = (overlay) => {
    try {
      const saved = JSON.parse(localStorage.getItem('activeOverlays') || '[]');
      const exists = saved.some(o => o._id === overlay._id);
      const next = exists ? saved.filter(o => o._id !== overlay._id) : [...saved, overlay];
      localStorage.setItem('activeOverlays', JSON.stringify(next));
      setSuccess(exists ? 'Overlay removed from active list.' : 'Overlay added to active list.');
      setTimeout(() => setSuccess(null), 2000);
    } catch (e) {
      console.error('Failed to update active overlays in localStorage', e);
      setError('Failed to apply overlay.');
      setTimeout(() => setError(null), 2000);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Overlay Settings
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h5" gutterBottom>
                {editingOverlay ? 'Edit Overlay' : 'Create New Overlay'}
              </Typography>
              <OverlayForm
                onSubmit={editingOverlay ?
                  (data) => handleUpdateOverlay(editingOverlay._id, data) :
                  handleCreateOverlay
                }
                initialData={editingOverlay}
                isLoading={loading}
              />
              {editingOverlay && (
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleCancelEdit}
                  sx={{ mt: 2 }}
                >
                  Cancel Edit
                </Button>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h5" gutterBottom>
              Saved Overlays
            </Typography>

            {loading && !editingOverlay ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                <CircularProgress />
              </Box>
            ) : overlays.length > 0 ? (
              <Grid container spacing={2}>
                {overlays.map(overlay => (
                  <Grid item xs={12} key={overlay._id}>
                    <OverlayCard
                      overlay={overlay}
                      onEdit={() => handleEditOverlay(overlay)}
                      onDelete={() => handleDeleteOverlay(overlay._id)}
                      onApply={() => handleApplyOverlay(overlay)}
                    />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography color="text.secondary">
                No overlays saved yet. Create your first overlay using the form.
              </Typography>
            )}
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default OverlaySettingsPage;
