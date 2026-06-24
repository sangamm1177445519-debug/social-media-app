import express from 'express';
import multer from 'multer';
import Post from '../models/Post.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Create Post Route
router.post('/create', upload.single('image'), async (req, res) => {
  try {
    const { caption, userId, user } = req.body; // यहाँ 'user' को भी निकाला

    if (!req.file) {
      return res.status(400).json({ message: "Image is required for a post!" });
    }

    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    const newPost = new Post({
      userId: userId || '123',
      user: user || '1234567890abcdef12345678', // यहाँ 'user' फ़ील्ड में डेटा डाल दिया
      caption: caption,
      image: base64Image 
    });

    await newPost.save();
    res.status(201).json({ message: "Post created successfully!", post: newPost });
  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get All Posts Route
router.get('/all', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;