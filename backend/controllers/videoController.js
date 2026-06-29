const axios = require('axios');
const Video = require('../models/Video');

// Helper: extract YouTube video ID from various URL formats
const extractVideoId = (url) => {
  const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

// GET /api/videos — get all saved videos for logged-in user
exports.getVideos = async (req, res) => {
  try {
    const videos = await Video.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/videos — save a new YouTube link
exports.addVideo = async (req, res) => {
  const { url } = req.body;

  if (!url) return res.status(400).json({ message: 'URL is required' });

  const videoId = extractVideoId(url);
  if (!videoId) return res.status(400).json({ message: 'Invalid YouTube URL' });

  try {
    // Fetch title + thumbnail from YouTube oEmbed (no API key needed)
    const oembedRes = await axios.get(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
    );

    const { title, thumbnail_url } = oembedRes.data;

    const video = await Video.create({
      userId: req.user._id,
      videoId,
      url,
      title,
      thumbnail: thumbnail_url,
    });

    res.status(201).json(video);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch video metadata' });
  }
};

// DELETE /api/videos/:id — remove a saved video
exports.deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) return res.status(404).json({ message: 'Video not found' });

    // Make sure the video belongs to the logged-in user
    if (video.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await video.deleteOne();
    res.json({ message: 'Video removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};