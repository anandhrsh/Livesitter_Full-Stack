# RTSP Livestream Viewer with Overlay Management

A full-stack application that allows users to view RTSP livestreams and add custom overlays. Built with Flask, MongoDB, and React.

## Features

- Play livestream videos from RTSP URLs
- Add, edit, and remove custom overlays (logos, text) on top of the livestream
- Save and manage overlay settings
- Basic video controls (play, pause, volume)

## Tech Stack

- **Backend**: Flask (Python)
- **Database**: MongoDB
- **Frontend**: React
- **Video Streaming**: Compatible with RTSP

## Project Structure

```
├── backend/               # Flask server
│   ├── app.py            # Main application file
│   ├── config.py         # Configuration settings
│   ├── models/           # Database models
│   └── routes/           # API endpoints
├── frontend/             # React application
│   ├── public/           # Static files
│   └── src/              # React source code
├── requirements.txt      # Python dependencies
└── README.md            # Project documentation
```

## Setup Instructions

### Backend Setup

1. Install Python dependencies:
   ```
   pip install -r requirements.txt
   ```

2. Set up MongoDB:
   - Install MongoDB or use MongoDB Atlas
   - Update the connection string in `.env` file

3. Start the Flask server:
   ```
   cd backend
   python app.py
   ```

### Frontend Setup

1. Install Node.js dependencies:
   ```
   cd frontend
   npm install
   ```

2. Start the React development server:
   ```
   npm start
   ```

## API Documentation

Detailed API documentation is available in the `docs/api_documentation.md` file.

## User Guide

For instructions on how to use the application, please refer to the `docs/user_guide.md` file.