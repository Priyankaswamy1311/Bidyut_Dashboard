import zenoh
import json
import time
import sys
import os

from unitree_sdk2py.core.channel import ChannelFactoryInitialize
from unitree_sdk2py.go2.sport.sport_client import SportClient

import importlib.util

config_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'config.py'))
spec = importlib.util.spec_from_file_location("config", config_path)
config = importlib.util.module_from_spec(spec)
spec.loader.exec_module(config)

# Global client
client = None

def listener(sample):
    # Decode the received payload from the Dashboard
    payload = json.loads(bytes(sample.payload).decode('utf-8'))
    
    # Handle Quick Actions
    action = payload.get('action', "")
    if action:
        print(f"Executing Quick Action -> {action}")
        if not client:
            return
            
        action_lower = action.lower()
        
        if action_lower == 'stand':
            client.StandUp()
        elif action_lower == 'sit':
            client.StandDown() # Or Sit if available
        elif action_lower in ['walk', 'run']:
            client.RecoveryStand()
        elif action_lower == 'stop':
            client.StopMove()
        elif action_lower == 'patrol':
            # Implement patrol logic or call specific API
            print("Patrol action triggered")
        else:
            print(f"Action '{action}' is not mapped to a direct SDK call yet.")
        return

    print(f"Moving Robot -> X: {payload['linear_x']}, Y: {payload['linear_y']}, Turn: {payload['angular_z']}")
    
    # Send the command to the physical motors!
    if client:
        # Move(vx, vy, vyaw)
        client.Move(payload['linear_x'], payload['linear_y'], payload['angular_z'])

def main():
    global client
    
    # Initialize Unitree SDK
    print("Connecting to Unitree Go2 Motors...")
    # enp3s0 or eth0 usually for Go2 internal connection
    ChannelFactoryInitialize(0, "eth0") 
    
    # Init Locomotion Client
    client = SportClient()
    client.SetTimeout(10.0)
    client.Init()
    print("Go2 Sport Client initialized!")

    # Initialize Zenoh session
    print("Initiating Zenoh session on Go2 Robot...")
    # zenoh.init_log_from_env_or("error") # Removed for compatibility with Zenoh 0.11.0
    
    conf = zenoh.Config()
    session = zenoh.open(conf)

    print(f"Subscribing to '{config.TELEOP_TOPIC}'...")
    sub = session.declare_subscriber(config.TELEOP_TOPIC, listener)
    
    print("Ready to drive Go2! Waiting for Dashboard commands...")
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nStopping Subscriber...")
    finally:
        session.close()

if __name__ == "__main__":
    main()
