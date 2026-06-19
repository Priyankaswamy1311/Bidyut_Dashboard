import zenoh
import json
import asyncio
import websockets
import sys
import os

import sys
import os
import importlib.util

# Explicitly load config.py by file path to prevent collision with system 'config' modules
config_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'config.py'))
spec = importlib.util.spec_from_file_location("config", config_path)
config = importlib.util.module_from_spec(spec)
spec.loader.exec_module(config)

# Global Zenoh session and publisher
session = None
pub = None

# Track connected websockets to broadcast telemetry
connected_websockets = set()

async def handle_client(websocket):
    print("Dashboard connected via WebSocket!")
    connected_websockets.add(websocket)
    try:
        async for message in websocket:
            # We expect a JSON message from the dashboard like {"linear_x": 0.5, "angular_z": 0.0}
            payload = json.loads(message)
            print(f"Received from Dashboard: {payload}")
            
            # Forward the exact payload over Zenoh to the G1
            data = json.dumps(payload).encode('utf-8')
            if pub:
                pub.put(data)
            
    except websockets.exceptions.ConnectionClosed:
        print("Dashboard disconnected.")
    except Exception as e:
        print(f"Error handling message: {e}")
    finally:
        connected_websockets.remove(websocket)

def telemetry_listener(sample):
    # When battery data comes from the robot via Zenoh, send it to the React Dashboard
    payload = bytes(sample.payload).decode('utf-8')
    for ws in connected_websockets:
        asyncio.create_task(ws.send(payload))

async def main():
    global session, pub
    print("Initiating Zenoh session on local station...")
    # zenoh.init_log_from_env_or("error") # Removed for 0.11.0 compatibility
    
    conf = zenoh.Config()
    session = zenoh.open(conf)
    pub = session.declare_publisher(config.TELEOP_TOPIC)
    print(f"Zenoh Publisher ready on topic: '{config.TELEOP_TOPIC}'")
    
    # Subscribe to telemetry from the robot
    session.declare_subscriber("bidyut/g1/telemetry", telemetry_listener)
    print("Zenoh Subscriber ready for telemetry")

    # Start the WebSocket Server on port 8765
    server = await websockets.serve(handle_client, "localhost", 8765)
    print("WebSocket Server started on ws://localhost:8765")
    print("Waiting for the Bidyut Dashboard to connect...")

    # Keep the server running forever
    await asyncio.Future()

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\nShutting down servers...")
        if session:
            session.close()
