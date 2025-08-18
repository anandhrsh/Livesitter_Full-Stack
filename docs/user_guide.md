# User Guide: RTSP Livestream Viewer with Overlay Management

## Introduction

The RTSP Livestream Viewer is an application that allows you to view RTSP video streams and add custom overlays to them. This guide will help you understand how to use the application effectively.

## Prerequisites

Before you begin, install/configure:

- **Python 3.11+** and `pip`.
- **Node.js 18+** and `npm`.
- **MongoDB** (local or Atlas). Default database name: `rtsp_overlay_app`.
- **FFmpeg** installed on your machine.
  - On Windows, verify the path to `ffmpeg.exe` in `backend/app.py` at `start_ffmpeg()`:
    - `C:\\Users\\harsh\\Downloads\\ffmpeg-7.1.1\\bin\\ffmpeg.exe` (update if your path differs).

Optional: Create a `.env` at project root to override defaults in `backend/config.py`:

```
SECRET_KEY=change-me
DEBUG=True
MONGO_URI=mongodb://localhost:27017/rtsp_overlay_app
```

## Getting Started

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

### Running the Application

1. Start the backend server:
   ```
   python backend/app.py
   ```
2. Start the frontend development server:
   ```
   cd frontend
   npm start
   ```
3. Open your browser and navigate to `http://localhost:3000`

## Using the Application

### Livestream Page

#### Viewing RTSP Streams

1. A default source URL is configured in `backend/config.py` as `DEFAULT_RTSP_URL` (currently an HLS test stream). You can override via the UI.
2. Enter your RTSP (or HLS) URL in the input and click "Apply". This calls `POST /api/rtsp-url` which restarts FFmpeg with your URL.
3. The player always loads from `http://localhost:5000/stream/stream.m3u8`. After applying, give FFmpeg a few seconds to reconnect.
4. RTSP URLs that require credentials should follow: `rtsp://username:password@host:port/path`.

#### Video Controls

- **Play/Pause**: Click the play/pause button to control video playback.
- **Volume**: Adjust the volume slider to change the audio level.
- **Mute**: Click the mute button to toggle audio on/off.

#### Managing Active Overlays

1. The Livestream page shows two sections:
   - **Active Overlays**: Overlays currently rendered on the video (stored in `localStorage` under `activeOverlays`).
   - **Saved Overlays**: Overlays saved in MongoDB via the API.
2. Click "Apply" on a saved overlay to add it to Active; click again (or "Remove") to remove it.
3. Use "Clear All" to remove all active overlays at once.

### Overlay Settings Page

#### Creating Overlays

1. Navigate to the Overlay Settings page using the navigation menu.
2. Fill out the overlay form with the following information:
   - **Type**: Choose between "Text" or "Image".
   - **Content**: For text overlays, enter the text content. For image overlays, provide an image URL.
   - **Position**: Use the X and Y sliders to set the position of the overlay on the video.
   - **Size**: Set the width and height of the overlay.
   - **Style** (for text overlays):
     - **Color**: Choose the text color.
     - **Background Color**: Set the background color (supports transparency).
     - **Font Size**: Adjust the font size.
     - **Font Weight**: Choose between normal, bold, etc.
3. Click "Save Overlay" to create the overlay.

#### Managing Existing Overlays

1. All saved overlays are displayed in the "Saved Overlays" section.
2. Each overlay card shows a preview of the overlay and its settings.
3. Use the "Edit" button to modify an existing overlay.
4. Use the "Delete" button to remove an overlay from the database.
5. When editing an overlay, the form will be pre-filled with the overlay's current settings.
6. Click "Save Changes" to update the overlay or "Cancel Edit" to discard changes.

## Troubleshooting

### Video Playback Issues

- Ensure the RTSP URL is correct and accessible.
- Check that your network allows RTSP traffic.
- Some RTSP streams may require authentication; include credentials in the URL if needed (rtsp://username:password@example.com/stream).
- If the video does not update after clicking Apply, wait ~5 seconds for FFmpeg to restart, then refresh.
- Confirm FFmpeg path in `backend/app.py` is correct and `hls/` directory is writable.

### Overlay Display Problems

- If overlays are not displaying correctly, try adjusting their position and size.
- For text overlays, ensure the text color contrasts with the video content for visibility.
- Image overlays work best with transparent PNG files.

### Connection Errors

- If you encounter connection errors to the backend, ensure the Flask server is running.
- Check that the proxy settings in the frontend's package.json are correctly pointing to the backend server.
- Ensure MongoDB is running and reachable via `MONGO_URI`.

## Advanced Usage

### Custom Styling

You can modify the application's appearance by editing the CSS files in the frontend/src directory.

### Adding New Features

The application is built with a modular architecture, making it easy to extend:

- Add new overlay types by extending the OverlayModel and corresponding components.
- Implement additional video player features by modifying the VideoPlayer component.
- Create new API endpoints in the backend to support additional functionality.

## Support

If you encounter any issues or have questions about the application, please open an issue on the project's GitHub repository.