import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Paper,
  Grid,
  Slider
} from '@mui/material';

const OverlayForm = ({ onSubmit, initialValues = null, submitButtonText = 'Create Overlay' }) => {
  const defaultValues = {
    type: 'text',
    content: '',
    position: { x: 10, y: 10 },
    size: { width: 200, height: 50 },
    style: {
      color: '#ffffff',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      fontSize: '16',
      fontWeight: 'normal',
      padding: '8px',
      borderRadius: '4px'
    }
  };

  const [formData, setFormData] = useState(initialValues || defaultValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleStyleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      style: {
        ...formData.style,
        [name]: value
      }
    });
  };

  const handlePositionChange = (axis, value) => {
    setFormData({
      ...formData,
      position: {
        ...formData.position,
        [axis]: value
      }
    });
  };

  const handleSizeChange = (dimension, value) => {
    setFormData({
      ...formData,
      size: {
        ...formData.size,
        [dimension]: value
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>
        {initialValues ? 'Edit Overlay' : 'Create New Overlay'}
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="type-label">Type</InputLabel>
              <Select
                labelId="type-label"
                name="type"
                value={formData.type}
                onChange={handleChange}
                label="Type"
              >
                <MenuItem value="text">Text</MenuItem>
                <MenuItem value="image">Image</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            {formData.type === 'text' ? (
              <TextField
                fullWidth
                label="Text Content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                multiline
                rows={2}
              />
            ) : (
              <TextField
                fullWidth
                label="Image URL"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="https://example.com/image.png"
              />
            )}
          </Grid>

          <Grid item xs={12}>
            <Typography gutterBottom>Position X (%)</Typography>
            <Slider
              value={formData.position.x}
              onChange={(e, value) => handlePositionChange('x', value)}
              min={0}
              max={100}
              valueLabelDisplay="auto"
            />
          </Grid>

          <Grid item xs={12}>
            <Typography gutterBottom>Position Y (%)</Typography>
            <Slider
              value={formData.position.y}
              onChange={(e, value) => handlePositionChange('y', value)}
              min={0}
              max={100}
              valueLabelDisplay="auto"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Width (px)"
              type="number"
              value={formData.size.width}
              onChange={(e) => handleSizeChange('width', parseInt(e.target.value, 10) || 0)}
              InputProps={{ inputProps: { min: 10 } }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Height (px)"
              type="number"
              value={formData.size.height}
              onChange={(e) => handleSizeChange('height', parseInt(e.target.value, 10) || 0)}
              InputProps={{ inputProps: { min: 10 } }}
            />
          </Grid>

          {formData.type === 'text' && (
            <>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Text Color"
                  name="color"
                  type="color"
                  value={formData.style.color}
                  onChange={handleStyleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Background Color"
                  name="backgroundColor"
                  type="color"
                  value={formData.style.backgroundColor.replace('rgba', 'rgb').replace(/,[^,]*\)/, ')')}
                  onChange={handleStyleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Font Size"
                  name="fontSize"
                  value={formData.style.fontSize.replace('px', '')}
                  onChange={(e) => handleStyleChange({
                    target: {
                      name: 'fontSize',
                      value: `${e.target.value}px`
                    }
                  })}
                  type="number"
                  InputProps={{ inputProps: { min: 8 } }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id="font-weight-label">Font Weight</InputLabel>
                  <Select
                    labelId="font-weight-label"
                    name="fontWeight"
                    value={formData.style.fontWeight}
                    onChange={handleStyleChange}
                    label="Font Weight"
                  >
                    <MenuItem value="normal">Normal</MenuItem>
                    <MenuItem value="bold">Bold</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </>
          )}

          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              {submitButtonText}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default OverlayForm;