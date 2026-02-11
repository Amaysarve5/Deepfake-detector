const express = require('express');
const path = require('path');
const multer = require('multer');
const inferVideo = require('../inferVideo');

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../deepfake api/temp_frames'));
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// POST /api/deepfake/detect
router.post('/detect', (req, res) => {
    console.log('Detect route called with body:', req.body);
    const { input } = req.body;

    if (!input) {
        return res.status(400).json({ message: 'Input (URL or path) is required', success: false });
    }

    console.log('Calling inferVideo with input:', input);
    inferVideo(input)
        .then(result => {
            if (result.error) {
                return res.status(400).json({ message: result.error, success: false });
            }
            res.status(200).json({ ...result, success: true });
        })
        .catch(error => {
            console.error('Inference error:', error.message);
            res.status(500).json({ message: 'Error running deepfake detection', success: false });
        });
});

// POST /api/deepfake/upload
router.post('/upload', upload.single('video'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded', success: false });
    }

    const videoPath = req.file.path;

    inferVideo(videoPath)
        .then(result => {
            // Clean up the uploaded file
            const fs = require('fs');
            fs.unlink(videoPath, (err) => {
                if (err) console.error('Error deleting temp file:', err);
            });

            if (result.error) {
                return res.status(400).json({ message: result.error, success: false });
            }
            res.status(200).json({ ...result, success: true });
        })
        .catch(error => {
            // Clean up the uploaded file
            const fs = require('fs');
            fs.unlink(videoPath, (err) => {
                if (err) console.error('Error deleting temp file:', err);
            });

            console.error('Inference error:', error.message);
            res.status(500).json({ message: 'Error running deepfake detection', success: false });
        });
});

module.exports = router;
