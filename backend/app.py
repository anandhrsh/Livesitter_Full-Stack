from flask import Flask, jsonify, send_from_directory, request
from flask_cors import CORS
import os
import subprocess
from config import Config
from routes.overlay_routes import overlay_bp

HLS_DIR = os.path.join(os.path.dirname(__file__), "hls")
FFMPEG_PROC = None  # global holder for ffmpeg process

def create_app(config_class=Config):
    app = Flask(__name__, static_folder='../frontend/build')
    app.config.from_object(config_class)
    
    # Enable CORS
    CORS(app)
    
    # Register blueprints
    app.register_blueprint(overlay_bp, url_prefix='/api')
    
    # Default route to serve React app
    @app.route('/', defaults={'path': ''})
    @app.route('/<path:path>')
    def serve(path):
        if path != "" and os.path.exists(app.static_folder + '/' + path):
            return send_from_directory(app.static_folder, path)
        else:
            return send_from_directory(app.static_folder, 'index.html')
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": "Not found"}), 404
    
    @app.errorhandler(500)
    def server_error(e):
        return jsonify({"error": "Internal server error"}), 500
    
    # Health check endpoint
    @app.route('/api/health')
    def health_check():
        return jsonify({"status": "healthy"}), 200
    
    # RTSP stream URL endpoints
    @app.route('/api/rtsp-url', methods=['GET'])
    def get_rtsp_url():
        return jsonify({"url": app.config['DEFAULT_RTSP_URL']}), 200

    @app.route('/api/rtsp-url', methods=['POST'])
    def set_rtsp_url():
        global FFMPEG_PROC
        data = request.get_json(silent=True) or {}
        new_url = data.get('url')
        if not new_url or not isinstance(new_url, str):
            return jsonify({"error": "Invalid or missing 'url'"}), 400

        # Update config in-memory
        app.config['DEFAULT_RTSP_URL'] = new_url

        # Ensure HLS dir exists
        if not os.path.exists(HLS_DIR):
            os.makedirs(HLS_DIR)

        # Stop existing ffmpeg if running
        if FFMPEG_PROC and FFMPEG_PROC.poll() is None:
            try:
                FFMPEG_PROC.terminate()
                FFMPEG_PROC.wait(timeout=5)
            except Exception:
                try:
                    FFMPEG_PROC.kill()
                except Exception:
                    pass
        
        # Start new ffmpeg with updated URL
        FFMPEG_PROC = start_ffmpeg(new_url)
        return jsonify({"status": "ok"}), 200
    
    # Serve HLS stream files
    @app.route('/stream/<path:filename>')
    def stream(filename):
        return send_from_directory(HLS_DIR, filename)

    return app


def start_ffmpeg(rtsp_url):
    """Start FFmpeg to pull RTSP stream and save as HLS in hls/ folder"""
    if not os.path.exists(HLS_DIR):
        os.makedirs(HLS_DIR)

    ffmpeg_command = [
        r"C:\Users\harsh\Downloads\ffmpeg-7.1.1\bin\ffmpeg.exe",  # <-- adjust if needed
        "-i", rtsp_url,
        "-c:v", "libx264",
        "-f", "hls",
        "-hls_time", "2",
        "-hls_list_size", "3",
        "-hls_flags", "delete_segments",
        os.path.join(HLS_DIR, "stream.m3u8")
    ]

    return subprocess.Popen(ffmpeg_command, stdout=subprocess.PIPE, stderr=subprocess.PIPE)


if __name__ == '__main__':
    app = create_app()
    
    # Start FFmpeg process
    rtsp_url = app.config['DEFAULT_RTSP_URL']
    FFMPEG_PROC = start_ffmpeg(rtsp_url)
    
    app.run(host='0.0.0.0', port=5000, debug=app.config['DEBUG'])
