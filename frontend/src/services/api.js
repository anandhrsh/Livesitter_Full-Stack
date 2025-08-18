import axios from 'axios';

const API_URL = '/api';

export const getOverlays = async () => {
  try {
    const response = await axios.get(`${API_URL}/overlays`);
    return response.data;
  } catch (error) {
    console.error('Error fetching overlays:', error);
    throw error;
  }
};

export const getOverlay = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/overlays/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching overlay ${id}:`, error);
    throw error;
  }
};

export const createOverlay = async (overlayData) => {
  try {
    const response = await axios.post(`${API_URL}/overlays`, overlayData);
    return response.data;
  } catch (error) {
    console.error('Error creating overlay:', error);
    throw error;
  }
};

export const updateOverlay = async (id, overlayData) => {
  try {
    const response = await axios.put(`${API_URL}/overlays/${id}`, overlayData);
    return response.data;
  } catch (error) {
    console.error(`Error updating overlay ${id}:`, error);
    throw error;
  }
};

export const deleteOverlay = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/overlays/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting overlay ${id}:`, error);
    throw error;
  }
};

export const getRtspUrl = async () => {
  try {
    const response = await axios.get(`${API_URL}/rtsp-url`);
    return response.data.url;
  } catch (error) {
    console.error('Error fetching RTSP URL:', error);
    throw error;
  }
};

export const setRtspUrl = async (url) => {
  try {
    const response = await axios.post(`${API_URL}/rtsp-url`, { url });
    return response.data;
  } catch (error) {
    console.error('Error setting RTSP URL:', error);
    throw error;
  }
};