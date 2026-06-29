const express = require('express');
const router = express.Router();
const { getVideos, addVideo, deleteVideo } = require('../controllers/videoController');
const protect = require('../middleware/auth');

// All video routes require login
router.use(protect);

router.get('/', getVideos);
router.post('/', addVideo);
router.delete('/:id', deleteVideo);

module.exports = router;