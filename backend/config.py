import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class Config:
    # Flask configuration
    SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-key-for-development-only')
    DEBUG = os.environ.get('DEBUG', 'True') == 'True'
    
    # MongoDB configuration
    MONGO_URI = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/rtsp_overlay_app')
    
    # Default stream (HLS) for testing: Mux Tears of Steel
    DEFAULT_RTSP_URL = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
