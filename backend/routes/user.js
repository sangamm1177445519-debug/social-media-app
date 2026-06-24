import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// 1. REGISTER (नया यूज़र बनाना)
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // चेक करें कि यूज़र पहले से तो नहीं है
    let userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'Username or Email already exists' });
    }

    // पासवर्ड को हैश (सुरक्षित) करें
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // नया यूज़र डेटाबेस में सेव करें
    const user = new User({
      username,
      email,
      password: hashedPassword
    });

    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 2. LOGIN (यूज़र लॉगिन)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // यूज़र को ईमेल से ढूंढें
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // पासवर्ड चेक करें
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // JWT Token जनरेट करें
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        bio: user.bio,
        profilePic: user.profilePic
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// 3. GET USER PROFILE (किसी भी यूज़र की प्रोफ़ाइल देखना)
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password'); // पासवर्ड छोड़कर बाकी डेटा लें
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});
// 4. FOLLOW A USER (यूजर को फॉलो करना)
router.post('/follow/:id', auth, async (req, res) => {
  try {
    if (req.user.id === req.params.id) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToFollow || !currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // चेक करें कि पहले से फॉलो तो नहीं किया है
    if (currentUser.following.includes(req.params.id)) {
      return res.status(400).json({ message: "You already follow this user" });
    }

    // फॉलो लिस्ट अपडेट करें
    await currentUser.updateOne({ $push: { following: req.params.id } });
    await userToFollow.updateOne({ $push: { followers: req.user.id } });

    // रियल-टाइम नोटिफिकेशन भेजें (Socket.io)
    req.io.to(req.params.id).emit('notification', {
      type: 'FOLLOW',
      message: `${currentUser.username} started following you!`,
      from: currentUser._id
    });

    res.json({ message: "User followed successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 5. UNFOLLOW A USER (अनफॉलो करना)
router.post('/unfollow/:id', auth, async (req, res) => {
  try {
    const userToUnfollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToUnfollow || !currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!currentUser.following.includes(req.params.id)) {
      return res.status(400).json({ message: "You do not follow this user" });
    }

    await currentUser.updateOne({ $pull: { following: req.params.id } });
    await userToUnfollow.updateOne({ $pull: { followers: req.user.id } });

    res.json({ message: "User unfollowed successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 6. SEARCH USERS (यूजर सर्च करना)
router.get('/search/:username', auth, async (req, res) => {
  try {
    // regex का इस्तेमाल करके नाम मैच करेंगे (i मतलब case-insensitive)
    const users = await User.find({
      username: { $regex: req.params.username, $options: 'i' }
    }).select('username profilePic bio');
    
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
export default router;