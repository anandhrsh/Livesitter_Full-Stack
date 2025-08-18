import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const OverlayCard = ({ overlay, onEdit, onDelete, onApply = () => { } }) => {
  // Safe defaults to avoid crashes if fields are missing
  const type = overlay?.type || 'text';
  const content = overlay?.content || '';
  const position = overlay?.position || { x: 0, y: 0 };
  const size = overlay?.size || { width: 0, height: 0 };

  let isActive = false;
  try {
    const saved = JSON.parse(localStorage.getItem('activeOverlays') || '[]');
    isActive = overlay?._id ? saved.some(o => o._id === overlay._id) : false;
  } catch {
    isActive = false;
  }
  return (
    <Card className="overlay-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" component="div">
            {type === 'text' ? 'Text Overlay' : 'Image Overlay'}
          </Typography>
          <Chip
            label={type}
            color={type === 'text' ? 'primary' : 'secondary'}
            size="small"
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          {type === 'text' ? (
            <Box
              sx={{
                p: 1,
                borderRadius: 1,
                backgroundColor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                maxHeight: '100px',
                overflow: 'auto'
              }}
            >
              <Typography variant="body2">
                {content || 'No content'}
              </Typography>
            </Box>
          ) : (
            <Box
              sx={{
                height: '100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                overflow: 'hidden'
              }}
            >
              {content ? (
                <img
                  src={content}
                  alt="Overlay Preview"
                  style={{ maxWidth: '100%', maxHeight: '100%' }}
                />
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No image URL
                </Typography>
              )}
            </Box>
          )}
        </Box>

        <Typography variant="body2" color="text.secondary" gutterBottom>
          Position: {position?.x ?? 0}% x {position?.y ?? 0}%
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Size: {size?.width ?? 0}px x {size?.height ?? 0}px
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          size="small"
          startIcon={<EditIcon />}
          onClick={() => onEdit(overlay)}
        >
          Edit
        </Button>
        <Button
          size="small"
          color="error"
          startIcon={<DeleteIcon />}
          onClick={() => onDelete(overlay?._id)}
        >
          Delete
        </Button>
        <Button
          size="small"
          color={isActive ? 'success' : 'primary'}
          variant="contained"
          onClick={() => onApply(overlay)}
          sx={{ ml: 'auto' }}
        >
          {isActive ? 'Applied' : 'Apply'}
        </Button>
      </CardActions>
    </Card>
  );
};

export default OverlayCard;