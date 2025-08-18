import React, { useState, useRef, useEffect } from 'react';
import { Box, Button, Slider, Typography, Paper } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import Hls from 'hls.js';

const VideoPlayer = ({ rtspUrl, overlays = [] }) => {
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  // Load HLS stream
  useEffect(() => {
    if (!videoRef.current) return;
    const el = videoRef.current;

    // Ensure muted + inline for autoplay
    el.muted = true;
    el.playsInline = true;

    if (Hls.isSupported()) {
      const hls = new Hls();
      // Always use backend HLS endpoint; backend restarts FFmpeg when URL changes
      const src = "http://localhost:5000/stream/stream.m3u8";
      hls.loadSource(src);
      hls.attachMedia(el);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        el.play().catch(() => {
          // Ignore autoplay rejection; user can press Play
        });
      });
      return () => {
        hls.destroy();
      };
    } else if (el.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari native HLS
      el.src = "http://localhost:5000/stream/stream.m3u8";
      el.play().catch(() => { });
    }
  }, []);

  // Control play/pause
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (playing) {
      el.play().catch(() => { });
    } else {
      el.pause();
    }
  }, [playing]);

  // Control volume
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.volume = volume;
    el.muted = muted;
  }, [volume, muted]);

  const handlePlayPause = () => {
    setPlaying(!playing);
  };

  const handleVolumeChange = (event, newValue) => {
    setVolume(newValue);
  };

  const handleToggleMute = () => {
    setMuted(!muted);
  };

  return (
    <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden' }}>
      <Box className="video-container" sx={{ aspectRatio: '16/9', position: 'relative' }}>
        <video
          ref={videoRef}
          muted
          playsInline
          autoPlay
          preload="auto"
          controls={false}
          style={{ width: "100%", height: "100%", backgroundColor: "black" }}
        />

        {/* Overlay Container */}
        <Box className="overlay-container" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          {overlays.map((overlay, index) => {
            const pos = overlay?.position || { x: 0, y: 0 };
            const sz = overlay?.size || { width: 0, height: 0 };
            const styleOverride = overlay?.style || {};
            const style = {
              position: "absolute",
              left: `${pos.x ?? 0}%`,
              top: `${pos.y ?? 0}%`,
              width: `${sz.width ?? 0}px`,
              height: `${sz.height ?? 0}px`,
              ...styleOverride
            };

            return (
              <Box
                key={overlay._id || index}
                className="overlay-item"
                style={style}
              >
                {overlay?.type === 'text' ? (
                  <Box className="overlay-text" style={styleOverride}>
                    {overlay?.content || ''}
                  </Box>
                ) : overlay?.type === 'image' ? (
                  <img
                    src={overlay?.content || ''}
                    alt="Overlay"
                    className="overlay-image"
                    style={styleOverride}
                  />
                ) : null}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Video Controls */}
      <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Button
            onClick={handlePlayPause}
            startIcon={playing ? <PauseIcon /> : <PlayArrowIcon />}
            variant="contained"
            color="primary"
            sx={{ mr: 2 }}
          >
            {playing ? 'Pause' : 'Play'}
          </Button>

          <Button
            onClick={handleToggleMute}
            startIcon={muted ? <VolumeOffIcon /> : <VolumeUpIcon />}
            variant="outlined"
          >
            {muted ? 'Unmute' : 'Mute'}
          </Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <VolumeUpIcon sx={{ mr: 1 }} />
          <Slider
            value={volume}
            onChange={handleVolumeChange}
            aria-labelledby="volume-slider"
            min={0}
            max={1}
            step={0.01}
            disabled={muted}
          />
        </Box>
      </Box>
    </Paper>
  );
};

export default VideoPlayer;