const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Upload middleware
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './uploads/';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// GET logged-in user's profile
// GET user by ID (public)
// GET current user's profile (private)
// GET user by ID (public)
// Get current logged-in user's profile


// Update current user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, bio } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = name || user.name;
    user.bio = bio || user.bio;
    await user.save();

    res.json({ name: user.name, bio: user.bio });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

// ✅ Get user by ID (for profile pages)
router.get('/profile', auth, async (req, res) => {
  try {
    console.log('Fetching profile for user ID:', req.user.id);

    const user = await User.findById(req.user.id).select('name email bio');
    if (!user) {
      console.log('User not found in DB');
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (err) {
    console.error('Error loading profile:', err);
    res.status(500).json({ message: 'Failed to load profile' });
  }
});



module.exports = router;
