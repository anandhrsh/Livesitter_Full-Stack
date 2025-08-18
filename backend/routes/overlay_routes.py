from flask import Blueprint, request, jsonify
from models.overlay import OverlayModel
from flask import current_app

overlay_bp = Blueprint('overlay', __name__)
overlay_model = None

@overlay_bp.before_request
def before_request():
    global overlay_model
    if overlay_model is None:
        overlay_model = OverlayModel(current_app.config['MONGO_URI'])

@overlay_bp.route('/overlays', methods=['POST'])
def create_overlay():
    """
    Create a new overlay
    ---
    tags:
      - overlays
    parameters:
      - in: body
        name: overlay
        description: Overlay data
        required: true
        schema:
          type: object
          properties:
            type:
              type: string
              description: Type of overlay (text or image)
            content:
              type: string
              description: Content of the overlay
            position:
              type: object
              properties:
                x:
                  type: number
                y:
                  type: number
            size:
              type: object
              properties:
                width:
                  type: number
                height:
                  type: number
            style:
              type: object
              description: Style properties for the overlay
    responses:
      201:
        description: Overlay created successfully
      400:
        description: Invalid request data
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
            
        overlay_id = overlay_model.create_overlay(data)
        return jsonify({'id': overlay_id, 'message': 'Overlay created successfully'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@overlay_bp.route('/overlays', methods=['GET'])
def get_all_overlays():
    """
    Get all overlays
    ---
    tags:
      - overlays
    responses:
      200:
        description: List of all overlays
    """
    try:
        overlays = overlay_model.get_all_overlays()
        return jsonify(overlays), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@overlay_bp.route('/overlays/<overlay_id>', methods=['GET'])
def get_overlay(overlay_id):
    """
    Get an overlay by ID
    ---
    tags:
      - overlays
    parameters:
      - in: path
        name: overlay_id
        type: string
        required: true
        description: ID of the overlay to retrieve
    responses:
      200:
        description: Overlay data
      404:
        description: Overlay not found
    """
    try:
        overlay = overlay_model.get_overlay(overlay_id)
        if not overlay:
            return jsonify({'error': 'Overlay not found'}), 404
        return jsonify(overlay), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@overlay_bp.route('/overlays/<overlay_id>', methods=['PUT'])
def update_overlay(overlay_id):
    """
    Update an overlay
    ---
    tags:
      - overlays
    parameters:
      - in: path
        name: overlay_id
        type: string
        required: true
        description: ID of the overlay to update
      - in: body
        name: overlay
        description: New overlay data
        required: true
        schema:
          type: object
          properties:
            type:
              type: string
            content:
              type: string
            position:
              type: object
              properties:
                x:
                  type: number
                y:
                  type: number
            size:
              type: object
              properties:
                width:
                  type: number
                height:
                  type: number
            style:
              type: object
    responses:
      200:
        description: Overlay updated successfully
      404:
        description: Overlay not found
      400:
        description: Invalid request data
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
            
        success = overlay_model.update_overlay(overlay_id, data)
        if not success:
            return jsonify({'error': 'Overlay not found or update failed'}), 404
            
        return jsonify({'message': 'Overlay updated successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@overlay_bp.route('/overlays/<overlay_id>', methods=['DELETE'])
def delete_overlay(overlay_id):
    """
    Delete an overlay
    ---
    tags:
      - overlays
    parameters:
      - in: path
        name: overlay_id
        type: string
        required: true
        description: ID of the overlay to delete
    responses:
      200:
        description: Overlay deleted successfully
      404:
        description: Overlay not found
    """
    try:
        success = overlay_model.delete_overlay(overlay_id)
        if not success:
            return jsonify({'error': 'Overlay not found or delete failed'}), 404
            
        return jsonify({'message': 'Overlay deleted successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500