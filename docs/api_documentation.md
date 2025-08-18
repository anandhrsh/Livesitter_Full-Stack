# API Documentation

## Overview

This document provides details about the backend API endpoints for the RTSP Livestream Viewer application. The API is built with Flask and provides endpoints for managing overlay settings and retrieving the RTSP stream URL.

## Base URL

All API endpoints are relative to the base URL: `http://localhost:5000/api`

The HLS video stream is served separately (not under `/api`) from: `http://localhost:5000/stream/stream.m3u8`.

## Authentication

Currently, the API does not require authentication.

## Endpoints

### Health

```
GET /health
```

Returns API health status.

Response:

```json
{ "status": "healthy" }
```

### Overlay Management

#### Get All Overlays

```
GET /overlays
```

**Response:**

```json
[
  {
    "_id": "60d21b4667d0d8992e610c85",
    "type": "text",
    "content": "Live Stream",
    "position": {
      "x": 10,
      "y": 20
    },
    "size": {
      "width": 200,
      "height": 50
    },
    "style": {
      "color": "#ffffff",
      "backgroundColor": "rgba(0,0,0,0.5)",
      "fontSize": 24,
      "fontWeight": "bold"
    },
    "created_at": "2023-06-19T12:00:00.000Z",
    "updated_at": "2023-06-19T12:00:00.000Z"
  }
]
```

#### Get Overlay by ID

```
GET /overlays/<overlay_id>
```

**Response:**

```json
{
  "_id": "60d21b4667d0d8992e610c85",
  "type": "text",
  "content": "Live Stream",
  "position": {
    "x": 10,
    "y": 20
  },
  "size": {
    "width": 200,
    "height": 50
  },
  "style": {
    "color": "#ffffff",
    "backgroundColor": "rgba(0,0,0,0.5)",
    "fontSize": 24,
    "fontWeight": "bold"
  },
  "created_at": "2023-06-19T12:00:00.000Z",
  "updated_at": "2023-06-19T12:00:00.000Z"
}
```

#### Create Overlay

```
POST /overlays
```

**Request Body:**

```json
{
  "type": "text",
  "content": "Live Stream",
  "position": {
    "x": 10,
    "y": 20
  },
  "size": {
    "width": 200,
    "height": 50
  },
  "style": {
    "color": "#ffffff",
    "backgroundColor": "rgba(0,0,0,0.5)",
    "fontSize": 24,
    "fontWeight": "bold"
  }
}
```

**Response (201):**

```json
{
  "id": "60d21b4667d0d8992e610c85",
  "message": "Overlay created successfully"
}
```

#### Update Overlay

```
PUT /overlays/<overlay_id>
```

**Request Body:**

```json
{
  "type": "text",
  "content": "Updated Text",
  "position": {
    "x": 15,
    "y": 25
  },
  "size": {
    "width": 250,
    "height": 60
  },
  "style": {
    "color": "#ffff00",
    "backgroundColor": "rgba(0,0,0,0.7)",
    "fontSize": 28,
    "fontWeight": "normal"
  }
}
```

**Response (200):**

```json
{ "message": "Overlay updated successfully" }
```

#### Delete Overlay

```
DELETE /overlays/<overlay_id>
```

**Response:**

```json
{
  "message": "Overlay deleted successfully"
}
```

### RTSP URL Management

#### Get Default RTSP URL

```
GET /rtsp-url
```

**Response:**

```json
{
  "url": "rtsp://example.com/stream"
}
```

#### Set RTSP URL (and restart ingest)

```
POST /rtsp-url
```

Updates the RTSP (or HLS) source URL used by the backend FFmpeg ingest. The backend restarts FFmpeg and continues serving HLS from `/stream/stream.m3u8`.

Request Body:

```json
{ "url": "rtsp://username:password@host:554/stream" }
```

Response (200):

```json
{ "status": "ok" }
```

## Error Handling

All API endpoints return appropriate HTTP status codes:

- `200 OK`: Request succeeded
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request parameters
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server-side error

Error responses include a message field:

```json
{
  "error": "Error message details"
}
```