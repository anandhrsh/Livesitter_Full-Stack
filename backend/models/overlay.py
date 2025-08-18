from pymongo import MongoClient
from bson.objectid import ObjectId
import datetime

class OverlayModel:
    def __init__(self, mongo_uri):
        self.client = MongoClient(mongo_uri)
        self.db = self.client.rtsp_overlay_app
        self.collection = self.db.overlays
    
    def create_overlay(self, overlay_data):
        """
        Create a new overlay setting
        
        Args:
            overlay_data (dict): Overlay data including type, content, position, size, etc.
            
        Returns:
            str: ID of the created overlay
        """
        overlay = {
            'type': overlay_data.get('type', 'text'),  # text or image
            'content': overlay_data.get('content', ''),
            'position': {
                'x': overlay_data.get('position', {}).get('x', 0),
                'y': overlay_data.get('position', {}).get('y', 0)
            },
            'size': {
                'width': overlay_data.get('size', {}).get('width', 100),
                'height': overlay_data.get('size', {}).get('height', 100)
            },
            'style': overlay_data.get('style', {}),
            'created_at': datetime.datetime.utcnow(),
            'updated_at': datetime.datetime.utcnow()
        }
        
        result = self.collection.insert_one(overlay)
        return str(result.inserted_id)
    
    def get_overlay(self, overlay_id):
        """
        Get an overlay by ID
        
        Args:
            overlay_id (str): ID of the overlay to retrieve
            
        Returns:
            dict: Overlay data or None if not found
        """
        try:
            overlay = self.collection.find_one({'_id': ObjectId(overlay_id)})
            if overlay:
                overlay['_id'] = str(overlay['_id'])
            return overlay
        except Exception as e:
            print(f"Error retrieving overlay: {e}")
            return None
    
    def get_all_overlays(self):
        """
        Get all overlays
        
        Returns:
            list: List of all overlays
        """
        overlays = list(self.collection.find())
        for overlay in overlays:
            overlay['_id'] = str(overlay['_id'])
        return overlays
    
    def update_overlay(self, overlay_id, overlay_data):
        """
        Update an existing overlay
        
        Args:
            overlay_id (str): ID of the overlay to update
            overlay_data (dict): New overlay data
            
        Returns:
            bool: True if update was successful, False otherwise
        """
        try:
            update_data = {}
            
            if 'type' in overlay_data:
                update_data['type'] = overlay_data['type']
                
            if 'content' in overlay_data:
                update_data['content'] = overlay_data['content']
                
            if 'position' in overlay_data:
                update_data['position'] = {
                    'x': overlay_data['position'].get('x', 0),
                    'y': overlay_data['position'].get('y', 0)
                }
                
            if 'size' in overlay_data:
                update_data['size'] = {
                    'width': overlay_data['size'].get('width', 100),
                    'height': overlay_data['size'].get('height', 100)
                }
                
            if 'style' in overlay_data:
                update_data['style'] = overlay_data['style']
                
            update_data['updated_at'] = datetime.datetime.utcnow()
            
            result = self.collection.update_one(
                {'_id': ObjectId(overlay_id)},
                {'$set': update_data}
            )
            
            return result.modified_count > 0
        except Exception as e:
            print(f"Error updating overlay: {e}")
            return False
    
    def delete_overlay(self, overlay_id):
        """
        Delete an overlay
        
        Args:
            overlay_id (str): ID of the overlay to delete
            
        Returns:
            bool: True if deletion was successful, False otherwise
        """
        try:
            result = self.collection.delete_one({'_id': ObjectId(overlay_id)})
            return result.deleted_count > 0
        except Exception as e:
            print(f"Error deleting overlay: {e}")
            return False