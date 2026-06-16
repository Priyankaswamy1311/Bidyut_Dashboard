import cv2
import sys

def convert_to_webm():
    cap = cv2.VideoCapture('app/public/videos/bidyut_robot.mp4')
    fps = cap.get(cv2.CAP_PROP_FPS)
    w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    
    fourcc = cv2.VideoWriter_fourcc(*'vp80')
    out = cv2.VideoWriter('app/public/videos/bidyut_robot.webm', fourcc, fps, (w, h))
    
    count = 0
    while True:
        ret, frame = cap.read()
        if not ret:
            break
        out.write(frame)
        count += 1
        if count % 20 == 0:
            print(f"Written {count} frames")
                                                                                                                                  
    cap.release()                                             
    out.release()
    print("WebM conversion done")

if __name__ == "__main__":
    convert_to_webm()
