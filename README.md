# Deepfake Detection Platform

<img width="1900" height="905" alt="Screenshot 2026-02-11 172335" src="https://github.com/user-attachments/assets/7a89f318-7234-4ebe-bbb5-7bf404d20bb5" />


An end-to-end **Deepfake Detection** web application with:

- **Frontend**: React + Vite UI for login/signup and video analysis
- **Backend**: Node.js + Express API for authentication and detection routes
- **AI Service**: Python + TensorFlow inference script that predicts whether a video is **REAL** or **FAKE**

Repository: [Amaysarve5/Deepfake-detector](https://github.com/Amaysarve5/Deepfake-detector)

---

## Features

- User authentication (signup/login with JWT)
- Deepfake detection from:
  - Video URL (e.g., YouTube links)
  - Uploaded video file
- AI output includes:
  - `prediction` (`REAL` or `FAKE`)
  - `confidence` score (%)
- Modern animated UI for detection workflow

---

## Tech Stack

### Frontend
- React 19
- Vite
- React Router
- Tailwind CSS
- Lucide Icons
- React Toastify

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT + bcrypt
- Joi validation
- Multer (file upload)

### AI / Inference
- Python
- TensorFlow / Keras
- OpenCV
- NumPy
- yt-dlp

---

## Project Structure

```text
deepFake-Detection/
├── backend/
│   ├── Controllers/
│   ├── Middlewares/
│   ├── Models/
│   ├── Routers/
│   ├── index.js
│   └── inferVideo.js
├── deepfake api/
│   ├── infer_video.py
│   ├── cnn_v2_final.keras
│   └── temp_frames/
└── frontend/
    ├── src/
    └── package.json
```

---

## Prerequisites

Make sure you have the following installed:

- Node.js (v18+ recommended)
- npm
- Python (3.9+ recommended)
- MongoDB (local or Atlas)

---

## Environment Variables

Create a `.env` file inside `backend/`:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

## Installation

### 1) Clone the repository

```bash
git clone https://github.com/Amaysarve5/Deepfake-detector.git
cd Deepfake-detector
```

### 2) Install backend dependencies

```bash
cd backend
npm install
```

### 3) Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 4) Install Python dependencies

From project root (or inside `deepfake api/`):

```bash
pip install tensorflow opencv-python numpy yt-dlp
```

> Ensure `deepfake api/cnn_v2_final.keras` exists before running inference.

---

## Run the Project

You need **both backend and frontend** running.

### Start backend

```bash
cd backend
npm start
```

Backend runs on: `http://localhost:8080`

### Start frontend

```bash
cd frontend
npm run dev
```

Frontend runs on: `http://localhost:5173` (default Vite port)

---

## API Endpoints

### Health
- `GET /` → API is running
- `GET /ping` → pong

### Auth
- `POST /auth/signup`
- `POST /auth/login`

### Deepfake Detection
- `POST /api/deepfake/detect`
  - Body:
    ```json
    { "input": "<video_url_or_local_path>" }
    ```
- `POST /api/deepfake/upload`
  - Form-data key: `video`

Sample success response:

```json
{
  "prediction": "FAKE",
  "confidence": 92.34,
  "success": true
}
```

---

## Notes

- Backend currently calls Python using the `py` launcher on Windows.
- Temporary uploaded videos are stored in `deepfake api/temp_frames/` and cleaned after inference.
- If detection fails, check:
  - Python dependencies
  - Model file path
  - Video URL/file validity

---

## Future Improvements

- Dockerize frontend/backend/AI pipeline
- Add model versioning and better inference logging
- Add role-based auth and protected detection history
- Deploy with CI/CD

---

## License

This project is currently unlicensed. Add a `LICENSE` file if you want to make usage terms explicit.
