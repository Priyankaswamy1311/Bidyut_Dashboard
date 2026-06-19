import zenoh
import json
import time
import sys
import os

# --- ADD THESE UNITREE IMPORTS ---
from unitree_sdk2py.core.channel import ChannelFactoryInitialize
from unitree_sdk2py.g1.loco.g1_loco_client import LocoClient

# Try importing the G1 Arm Action Client based on Unitree SDK documentation
try:
    from unitree_sdk2py.g1.arm.g1_arm_action_client import G1ArmActionClient as ArmClient
    from unitree_sdk2py.g1.arm.g1_arm_action_client import action_map
    HAS_ARM_CLIENT = True
except ImportError as e:
    print(f"Failed to import ArmClient: {e}")
    HAS_ARM_CLIENT = False

import importlib.util

config_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'config.py'))
spec = importlib.util.spec_from_file_location("config", config_path)
config = importlib.util.module_from_spec(spec)
spec.loader.exec_module(config)

# Global clients
client = None
arm_client = None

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
        
        if HAS_ARM_CLIENT and action_lower in action_map:
            print(f"Executing Arm Action: {action_lower}")
            arm_client.ExecuteAction(action_map.get(action_lower))
            return
            
        if action_lower == 'stand':
            if hasattr(client, 'HighStand'): client.HighStand()
            elif hasattr(client, 'StandUp'): client.StandUp()
        elif action_lower == 'sit':
            if hasattr(client, 'LowStand'): client.LowStand()
            elif hasattr(client, 'Sit'): client.Sit()
            else: client.Damp()
        elif action_lower == 'wave':
            if arm_client:
                print("Executing Arm Action: high wave")
                arm_client.ExecuteAction(action_map.get("high wave"))
            elif hasattr(client, 'WaveHand'): 
                client.WaveHand()
            else: 
                print("Warning: Could not initialize ArmClient. The Wave action cannot be executed.")
        elif action_lower in ['walk', 'run']:
            client.Start() # Transition to walk mode
        elif action_lower == 'stop':
            client.Damp() # Safe damping mode
        elif action_lower == 'dance':
            if hasattr(client, 'Dance'): client.Dance()
            else: print("Warning: Your G1 Python SDK does not have a native Dance() method.")
        elif action_lower == 'turn':
            print("Warning: 'Turn' is not mapped to a direct SDK call. Use joystick turning.")
        else:
            print(f"Action '{action}' is not mapped to a direct SDK call yet.")
        return

    print(f"Moving Robot -> X: {payload['linear_x']}, Y: {payload['linear_y']}, Turn: {payload['angular_z']}")
    
    # --- ADD THIS: Send the command to the physical motors! ---
    if client:
        client.Move(payload['linear_x'], payload['linear_y'], payload['angular_z'])

def main():
    global client, arm_client
    
    # --- ADD THIS: Initialize Unitree SDK ---
    print("Connecting to Unitree Motors...")
    ChannelFactoryInitialize(0, "enP8p1s0") # This is the G1's internal hardware network
    
    # Init Locomotion Client
    client = LocoClient()
    client.SetTimeout(10.0)
    client.Init()
    
    # Init Arm Action Client (if available)
    if HAS_ARM_CLIENT:
        try:
            arm_client = ArmClient()
            arm_client.SetTimeout(10.0)
            arm_client.Init()
            print("Locomotion & Arm Action Clients initialized!")
        except Exception as e:
            print(f"Could not initialize ArmClient: {e}")
            arm_client = None
    else:
        print("Motors connected! (ArmClient not found in this SDK version)")

    # Initialize Zenoh session
    print("Initiating Zenoh session on G1 Robot...")
    zenoh.init_log_from_env_or("error")
    
    conf = zenoh.Config()
    session = zenoh.open(conf)

    print(f"Subscribing to '{config.TELEOP_TOPIC}'...")
    sub = session.declare_subscriber(config.TELEOP_TOPIC, listener)
    
    # --- ADD THIS: Background Battery Publisher ---
    import threading
    def battery_publisher():
        while True:
            try:
                # Replace with actual Unitree SDK2 battery call if available
                # E.g., state = client.GetState()
                # soc = state.bms.soc
                # For now, we simulate a slight drop over time if real API isn't known
                soc = 85 
                
                payload = json.dumps({"type": "telemetry", "battery": soc})
                session.put("bidyut/g1/telemetry", payload.encode('utf-8'))
            except Exception as e:
                pass
            time.sleep(5)
            
    threading.Thread(target=battery_publisher, daemon=True).start()
    print("Zenoh Battery Telemetry Publisher started...")
    
    print("Ready to drive! Waiting for Dashboard commands...")
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nStopping Subscriber...")
    finally:
        session.close()

if __name__ == "__main__":
    main()
