import requests
import json
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Base URL for API
BASE_URL = 'http://localhost:5000/api'

def test_get_rtsp_url():
    """Test retrieving the default RTSP URL"""
    response = requests.get(f'{BASE_URL}/rtsp-url')
    print(f"\nGET /rtsp-url - Status: {response.status_code}")
    if response.status_code == 200:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    else:
        print(f"Error: {response.text}")

def test_create_overlay():
    """Test creating a new overlay"""
    # Sample text overlay
    text_overlay = {
        "type": "text",
        "content": "Test Overlay",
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
    
    response = requests.post(f'{BASE_URL}/overlays', json=text_overlay)
    print(f"\nPOST /overlays - Status: {response.status_code}")
    if response.status_code in [200, 201]:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        return response.json().get('_id')  # Return the ID for further testing
    else:
        print(f"Error: {response.text}")
        return None

def test_get_all_overlays():
    """Test retrieving all overlays"""
    response = requests.get(f'{BASE_URL}/overlays')
    print(f"\nGET /overlays - Status: {response.status_code}")
    if response.status_code == 200:
        overlays = response.json()
        print(f"Found {len(overlays)} overlays")
        if overlays:
            print(f"First overlay: {json.dumps(overlays[0], indent=2)}")
        return overlays
    else:
        print(f"Error: {response.text}")
        return []

def test_get_overlay_by_id(overlay_id):
    """Test retrieving a specific overlay by ID"""
    if not overlay_id:
        print("\nSkipping GET /overlays/<id> test: No overlay ID provided")
        return
        
    response = requests.get(f'{BASE_URL}/overlays/{overlay_id}')
    print(f"\nGET /overlays/{overlay_id} - Status: {response.status_code}")
    if response.status_code == 200:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    else:
        print(f"Error: {response.text}")

def test_update_overlay(overlay_id):
    """Test updating an overlay"""
    if not overlay_id:
        print("\nSkipping PUT /overlays/<id> test: No overlay ID provided")
        return
        
    # Updated overlay data
    updated_overlay = {
        "type": "text",
        "content": "Updated Test Overlay",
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
    
    response = requests.put(f'{BASE_URL}/overlays/{overlay_id}', json=updated_overlay)
    print(f"\nPUT /overlays/{overlay_id} - Status: {response.status_code}")
    if response.status_code == 200:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    else:
        print(f"Error: {response.text}")

def test_delete_overlay(overlay_id):
    """Test deleting an overlay"""
    if not overlay_id:
        print("\nSkipping DELETE /overlays/<id> test: No overlay ID provided")
        return
        
    response = requests.delete(f'{BASE_URL}/overlays/{overlay_id}')
    print(f"\nDELETE /overlays/{overlay_id} - Status: {response.status_code}")
    if response.status_code == 200:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    else:
        print(f"Error: {response.text}")

def run_all_tests():
    """Run all API tests in sequence"""
    print("===== RTSP Livestream API Tests =====\n")
    
    # Test getting RTSP URL
    test_get_rtsp_url()
    
    # Test overlay CRUD operations
    overlay_id = test_create_overlay()
    test_get_all_overlays()
    test_get_overlay_by_id(overlay_id)
    test_update_overlay(overlay_id)
    
    # Uncomment to test deletion (will remove the test overlay)
    # test_delete_overlay(overlay_id)
    
    print("\n===== Tests Completed =====")

if __name__ == "__main__":
    run_all_tests()