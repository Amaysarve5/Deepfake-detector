import os
import sys
import json
import cv2
import numpy as np

# Silence logs
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"
os.environ["OPENCV_LOG_LEVEL"] = "SILENT"

import tensorflow as tf

import yt_dlp

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "cnn_v2_final.keras")
TEMP_VIDEO = os.path.join(BASE_DIR, "temp_video.mp4")

IMAGE_SIZE = 224
NUM_FRAMES = 15  # Original frame count

# -------- Helper: JSON Exit --------
def json_exit(data, code=1):
    print(json.dumps(data))
    sys.exit(code)

# -------- Load Model --------
if not os.path.exists(MODEL_PATH):
    json_exit({"error": "Model file missing", "path": MODEL_PATH})

model = tf.keras.models.load_model(MODEL_PATH)

# -------- Download Video --------
def download_video(url):
    if os.path.exists(TEMP_VIDEO):
        os.remove(TEMP_VIDEO)

    ydl_opts = {
        "format": "best[ext=mp4]/best",
        "outtmpl": TEMP_VIDEO,
        "quiet": True,
        "no_warnings": True,
        "noprogress": True,
        "verbose": False
    }

    import logging
    logging.getLogger("yt_dlp").setLevel(logging.CRITICAL)

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            from contextlib import redirect_stdout, redirect_stderr
            import io
            with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
                ydl.download([url])
    except yt_dlp.DownloadError as e:
        raise RuntimeError(f"Download failed: {str(e)}")
    except yt_dlp.ExtractorError as e:
        raise RuntimeError(f"Extractor error: {str(e)}")
    except Exception as e:
        raise RuntimeError(f"Network or download error: {str(e)}")

    return TEMP_VIDEO

# -------- Extract Frames --------
def extract_frames(video_path):
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise RuntimeError("Unable to open video")

    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    fps = cap.get(cv2.CAP_PROP_FPS)
    
    if total_frames <= 0:
        cap.release()
        raise RuntimeError("Video has no frames")

    # Sample frames more efficiently - focus on beginning, middle, and end
    if total_frames <= NUM_FRAMES:
        # If video is short, take all frames
        frame_indices = list(range(total_frames))
    else:
        # Sample from different parts of the video
        frame_indices = []
        # Beginning frames
        frame_indices.extend(range(min(3, total_frames)))
        # Middle frames  
        mid_start = max(3, total_frames // 3)
        mid_end = min(total_frames - 3, 2 * total_frames // 3)
        if mid_end > mid_start:
            frame_indices.extend(np.linspace(mid_start, mid_end, NUM_FRAMES // 2, dtype=int))
        # End frames
        if total_frames > 6:
            frame_indices.extend(range(max(0, total_frames - 3), total_frames))
        
        # Remove duplicates and sort
        frame_indices = sorted(list(set(frame_indices)))

    frames = []
    
    for frame_idx in frame_indices:
        cap.set(cv2.CAP_PROP_POS_FRAMES, frame_idx)
        ret, frame = cap.read()
        if ret:
            frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            frame = cv2.resize(frame, (IMAGE_SIZE, IMAGE_SIZE))
            frames.append(frame / 255.0)

    cap.release()

    if len(frames) == 0:
        raise RuntimeError("No frames extracted")

    return np.array(frames, dtype=np.float32)

# -------- Main Inference --------
def run(video_input):
    try:
        if video_input.startswith(("http://", "https://")):
            video_path = download_video(video_input)
        else:
            video_path = video_input.strip('"').strip("'")

        if not os.path.exists(video_path):
            raise FileNotFoundError(f"Video not found: {video_path}")

        frames = extract_frames(video_path)
        preds = model.predict(frames, verbose=0)
        score = float(np.mean(preds))

        result = {
            "prediction": "FAKE" if score >= 0.5 else "REAL",
            "confidence": round((score if score >= 0.5 else 1 - score) * 100, 2)
        }

        json_exit(result, code=0)

    except Exception as e:
        json_exit({
            "error": "Inference failed",
            "message": str(e)
        })

# -------- Entry Point --------
if __name__ == "__main__":
    if len(sys.argv) < 2:
        json_exit({
            "error": "Invalid arguments",
            "usage": "python infer.py <video_path_or_url>",
            "received": sys.argv
        })

    run(sys.argv[1])
